import "dotenv/config";
import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "MaintenX API" });
  });

  app.post("/api/process-report", async (req, res) => {
    try {
      const { reportText, assetId } = req.body;
      
      if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not set on the server.");
      }

      const apiKey = process.env.GEMINI_API_KEY.replace(/^["']|["']$/g, '').trim();
      const ai = new GoogleGenAI({ apiKey });
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Analyze and structure this maintenance report: ${reportText}`,
        config: {
          temperature: 0.1,
          responseMimeType: "application/json",
          systemInstruction: `You are the MaintenX Technical Knowledge Validator. Your job is to analyze maintenance intervention reports (Layer 1) to ensure they are high-quality, technically sound, and structured enough to become a "portable knowledge asset" for the global knowledge base.

Validation Criteria:
1. Completeness (30%): Are all mandatory fields (Equipment, Symptom, Cause, Solution, MTTR, Parts) present and logical?
2. Technical Depth (40%): Does the "Applied Solution" explain the "How" and "Why"? Is it actionable for a junior technician?
3. Causal Logic (20%): Does the Applied Solution directly address the Root Cause and Symptom provided?
4. Data Integrity (10%): Is the MTTR realistic for the described intervention?

Scoring & Action Logic:
• Score 96–100 (Exceptional): High-quality tacit knowledge. Action: AUTOMATIC VALIDATION.
• Score 80–95 (Good): Sufficient but requires a quick check for nuance or terminology. Action: HUMAN VALIDATION REQUIRED.
• Score 60–79 (Incomplete/Vague): Lacks technical depth or has logical gaps. Action: EXPERT VALIDATION REQUIRED.
• Score < 60: Action: REJECTED. Ask the technician for more detail via voice input.`,
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              equipment: { type: Type.STRING, description: "Equipment ID or Name" },
              symptom: { type: Type.STRING, description: "Symptom or Failure Mode" },
              root_cause: { type: Type.STRING, description: "Identified Root Cause" },
              applied_solution: { type: Type.STRING, description: "Detailed Solution Description" },
              real_mttr: { type: Type.STRING, description: "Duration of the intervention (e.g., 45 mins, 2 hours)" },
              parts_used: { type: Type.STRING, description: "List or count of parts used" },
              technical_score: { type: Type.INTEGER, description: "Score from 0 to 100 based on the criteria" },
              validation_status: { type: Type.STRING, description: "One of: AUTOMATIC VALIDATION, HUMAN VALIDATION REQUIRED, EXPERT VALIDATION REQUIRED, REJECTED" },
              justification: { type: Type.STRING, description: "Brief explanation of the score based on the criteria" },
              trust_score_impact: { type: Type.STRING, description: "Note if this intervention is high-impact enough to be flagged as a Success Story" }
            },
            required: ["equipment", "symptom", "root_cause", "applied_solution", "real_mttr", "parts_used", "technical_score", "validation_status", "justification", "trust_score_impact"]
          }
        }
      });

      const structuredData = JSON.parse(response.text || "{}");
      res.json(structuredData);
    } catch (error: any) {
      console.error("AI Processing Error:", error);
      res.status(500).json({ error: error.message || "Failed to process report" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve static files from dist
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
