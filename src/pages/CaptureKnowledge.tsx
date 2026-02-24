import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Camera, Upload, ShieldCheck, CheckCircle, AlertTriangle, Loader2, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface StructuredData {
  equipment?: string;
  symptom?: string;
  root_cause?: string;
  applied_solution?: string;
  real_mttr?: string;
  parts_used?: string;
  technical_score?: number;
  validation_status?: string;
  justification?: string;
  trust_score_impact?: string;
}

const MOCK_ASSETS = [
  { id: '1', name: 'Centrifugal Pump P-101', type: 'Pump', sap_id: 'EQ-9921' },
  { id: '2', name: 'Conveyor Belt CB-05', type: 'Conveyor', sap_id: 'EQ-8832' },
  { id: '3', name: 'Compressor C-200', type: 'Compressor', sap_id: 'EQ-7743' },
];

export default function CaptureKnowledge() {
  const [reportText, setReportText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [structuredData, setStructuredData] = useState<StructuredData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          setReportText((prev) => prev + (prev ? ' ' : '') + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
    } else {
      try {
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (e) {
        console.error("Failed to start speech recognition", e);
      }
    }
  };

  const handleProcessAI = async () => {
    if (!reportText.trim()) return;
    setIsProcessing(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/process-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reportText, assetId: selectedAsset })
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to process report');
      }
      
      setStructuredData(data);
    } catch (error: any) {
      console.error("Failed to process report", error);
      setErrorMsg(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Mock submit to Supabase
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Report submitted successfully for review!');
      setReportText('');
      setStructuredData(null);
      setSelectedAsset('');
    }, 1000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
          Capture <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Knowledge</span>
        </h1>
        <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Layer 1: Real-Time Operational Memory</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Column: Input */}
        <div className="space-y-8">
          {/* Asset Selector */}
          <div className="space-y-3">
            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Target Asset Identification</label>
            <select 
              value={selectedAsset}
              onChange={(e) => setSelectedAsset(e.target.value)}
              className="w-full bg-industrial-card border border-zinc-800 rounded-xl px-4 py-4 text-zinc-100 font-bold uppercase tracking-wider text-xs focus:outline-none focus:ring-1 focus:ring-neon-green/50 transition-all"
            >
              <option value="">Select Asset from Registry...</option>
              {MOCK_ASSETS.map(asset => (
                <option key={asset.id} value={asset.id}>
                  {asset.sap_id} - {asset.name}
                </option>
              ))}
            </select>
          </div>

          {/* Report Textarea */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Intervention Field Notes</label>
              <button 
                onClick={toggleRecording}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isRecording ? 'bg-red-500/10 text-red-500 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'bg-industrial-card text-zinc-500 border border-zinc-800 hover:text-zinc-300'}`}
              >
                {isRecording ? (
                  <><Mic className="w-3 h-3 animate-pulse" /> Recording Active</>
                ) : (
                  <><MicOff className="w-3 h-3" /> Voice Capture</>
                )}
              </button>
            </div>
            <textarea
              value={reportText}
              onChange={(e) => setReportText(e.target.value)}
              placeholder="DESCRIBE SYMPTOM, FINDINGS, AND RESOLUTION STEPS..."
              className="w-full h-64 bg-industrial-card border border-zinc-800 rounded-xl px-6 py-5 text-zinc-100 placeholder:text-zinc-700 font-medium text-sm focus:outline-none focus:ring-1 focus:ring-neon-green/50 transition-all resize-none leading-relaxed"
            />
          </div>

          {/* Attachments */}
          <div className="flex gap-4">
            <button className="flex-1 flex items-center justify-center gap-3 bg-industrial-card border border-zinc-800 hover:border-neon-green/30 rounded-xl px-4 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 transition-all">
              <Camera className="w-4 h-4" />
              Capture Image
            </button>
            <button className="flex-1 flex items-center justify-center gap-3 bg-industrial-card border border-zinc-800 hover:border-neon-green/30 rounded-xl px-4 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-400 transition-all">
              <Upload className="w-4 h-4" />
              Upload Asset
            </button>
          </div>

          {/* Process Button */}
          <button 
            onClick={handleProcessAI}
            disabled={!reportText.trim() || isProcessing}
            className="w-full flex items-center justify-center gap-3 bg-neon-green hover:bg-white disabled:bg-zinc-900 disabled:text-zinc-700 text-industrial-dark rounded-xl px-4 py-5 text-xs font-black uppercase italic tracking-widest transition-all shadow-[0_0_20px_rgba(74,222,128,0.1)]"
          >
            {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
            {isProcessing ? 'Analyzing Technical Logic...' : 'Validate & Structure Knowledge'}
          </button>
          
          {errorMsg && (
            <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-5 flex gap-4 text-red-500 text-[10px] font-bold uppercase tracking-wider leading-relaxed">
              <AlertTriangle className="w-5 h-5 shrink-0 text-red-500" />
              <p>{errorMsg}</p>
            </div>
          )}
        </div>

        {/* Right Column: Preview */}
        <div className="bg-industrial-card/50 border border-zinc-800 rounded-xl p-8 flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-neon-green/20"></div>
          
          <h2 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mb-8 flex items-center gap-3">
            <FileText className="w-4 h-4 text-neon-green" />
            Knowledge Asset Preview
          </h2>

          {!structuredData ? (
            <div className="flex-1 flex flex-col items-center justify-center text-zinc-700 space-y-6">
              <ShieldCheck className="w-16 h-16 opacity-10" />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-center max-w-xs leading-relaxed">
                Awaiting AI validation to generate structured technical memory card.
              </p>
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 flex-1"
            >
              {/* Score & Header */}
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-zinc-100 uppercase italic tracking-tighter">{structuredData.equipment || 'UNIDENTIFIED ASSET'}</h3>
                  <div className="flex flex-wrap gap-3 mt-3">
                    <span className={`px-3 py-1.5 text-[10px] font-black rounded-lg border uppercase tracking-widest ${
                      structuredData.validation_status?.includes('AUTOMATIC') ? 'bg-neon-green/10 border-neon-green/30 text-neon-green shadow-[0_0_10px_rgba(74,222,128,0.1)]' :
                      structuredData.validation_status?.includes('HUMAN') ? 'bg-blue-500/10 border-blue-500/30 text-blue-400' :
                      structuredData.validation_status?.includes('EXPERT') ? 'bg-neon-yellow/10 border-neon-yellow/30 text-neon-yellow' :
                      'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}>
                      {structuredData.validation_status || 'PENDING VALIDATION'}
                    </span>
                  </div>
                </div>
                <div className={`flex flex-col items-center justify-center w-20 h-20 rounded-xl border-2 ${
                  (structuredData.technical_score || 0) >= 90 ? 'bg-neon-green/10 border-neon-green/50 text-neon-green shadow-[0_0_15px_rgba(74,222,128,0.2)]' :
                  (structuredData.technical_score || 0) >= 75 ? 'bg-neon-yellow/10 border-neon-yellow/50 text-neon-yellow' :
                  'bg-red-500/10 border-red-500/50 text-red-500'
                }`}>
                  <span className="text-3xl font-black italic">{structuredData.technical_score || 0}</span>
                  <span className="text-[8px] font-black uppercase tracking-widest opacity-80 mt-1">Score</span>
                </div>
              </div>

              {/* Justification */}
              {structuredData.justification && (
                <div className="bg-industrial-dark/50 border border-zinc-800 rounded-xl p-5 text-zinc-400 text-[10px] font-bold uppercase tracking-wider leading-relaxed">
                  <span className="text-neon-green block mb-2 font-black tracking-[0.2em]">AI VALIDATION LOG:</span>
                  {structuredData.justification}
                </div>
              )}

              {/* Data Fields */}
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block mb-2">Symptom / Failure Mode</span>
                    <p className="text-zinc-200 text-xs font-bold uppercase tracking-wider leading-relaxed">{structuredData.symptom || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block mb-2">Root Cause Analysis</span>
                    <p className="text-zinc-200 text-xs font-bold uppercase tracking-wider leading-relaxed">{structuredData.root_cause || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block mb-2">Applied Technical Solution</span>
                    <p className="text-zinc-200 text-xs font-bold uppercase tracking-wider leading-relaxed">{structuredData.applied_solution || 'N/A'}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
                  <div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block mb-2">Real MTTR</span>
                    <p className="text-neon-green text-xs font-black italic tracking-tighter">{structuredData.real_mttr || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest block mb-2">Parts Consumed</span>
                    <p className="text-zinc-200 text-xs font-bold uppercase tracking-wider">{structuredData.parts_used || 'N/A'}</p>
                  </div>
                </div>

                {structuredData.trust_score_impact && (
                  <div className="pt-6 border-t border-zinc-800">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-3 h-3 text-neon-yellow" />
                      <span className="text-[10px] font-black text-neon-yellow uppercase tracking-[0.2em]">Trust Score Impact</span>
                    </div>
                    <p className="text-zinc-400 text-[10px] font-bold uppercase tracking-wider italic">{structuredData.trust_score_impact}</p>
                  </div>
                )}
              </div>

              <div className="pt-8 mt-auto">
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting || (structuredData.technical_score || 0) < 60}
                  className="w-full flex items-center justify-center gap-3 bg-zinc-100 hover:bg-white disabled:bg-zinc-900 disabled:text-zinc-700 text-industrial-dark rounded-xl px-4 py-4 text-xs font-black uppercase italic tracking-widest transition-all"
                >
                  {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
                  {(structuredData.technical_score || 0) < 60 ? 'Score Critical - Review Required' : 'Commit to Knowledge Base'}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
