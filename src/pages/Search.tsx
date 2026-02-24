import React, { useState } from 'react';
import { Search as SearchIcon, Zap, FileText } from 'lucide-react';

export default function Search() {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  
  const handleSearch = () => {
    if (query.trim()) {
      setHasSearched(true);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <header>
        <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
          Operational <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Intelligence</span>
        </h1>
        <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Layer 3: Real-Time Matching & MTTR Prediction</p>
      </header>

      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
          <SearchIcon className="h-5 w-5 text-zinc-600 group-focus-within:text-neon-green transition-colors" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          className="block w-full pl-14 pr-4 py-6 bg-industrial-card border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-700 focus:ring-1 focus:ring-neon-green/50 focus:border-neon-green/50 transition-all text-xl font-black uppercase italic tracking-tighter"
          placeholder="Vibration + Centrifugal Pump + Phosphate Sector"
        />
        <button 
          onClick={handleSearch}
          className="absolute inset-y-3 right-3 bg-neon-green hover:bg-white text-industrial-dark px-8 rounded-lg font-black flex items-center gap-3 transition-all uppercase italic text-xs tracking-widest shadow-[0_0_15px_rgba(74,222,128,0.2)]"
        >
          <Zap className="w-4 h-4" /> Search
        </button>
      </div>

      {!hasSearched ? (
        <div className="bg-industrial-card/50 border border-zinc-800 rounded-xl p-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-neon-green/10"></div>
          <FileText className="w-20 h-20 text-zinc-800 mb-8" />
          <h2 className="text-2xl font-black text-zinc-100 uppercase italic tracking-tighter">Knowledge Retrieval Engine</h2>
          <p className="text-zinc-500 mt-4 max-w-md font-bold uppercase tracking-widest text-[10px] leading-relaxed">Type a symptom above to find matching past cases and recommended fixes from the global asset base.</p>
        </div>
      ) : (
        <div className="mt-12 space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col lg:flex-row gap-10 items-start">
            <div className="lg:w-1/3 text-zinc-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
              <strong className="text-neon-green block mb-3 font-black tracking-[0.2em]">OPERATIONAL SCENARIO:</strong> 
              JUNIOR TECHNICIAN FACES PUMP P-312 VIBRATING. INSTEAD OF GUESSING FOR 6 HOURS, THE SYSTEM RETRIEVES HASSAN'S SOLUTION FROM 6 MONTHS AGO IN SECONDS.
            </div>
            
            <div className="lg:w-2/3 bg-industrial-card rounded-xl overflow-hidden border border-zinc-800 w-full relative group hover:border-zinc-700 transition-all">
              <div className="absolute top-0 left-0 w-1 h-full bg-neon-green/20"></div>
              <div className="bg-industrial-dark p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800">
                <h3 className="text-zinc-100 font-black text-2xl uppercase italic tracking-tighter">Match Found</h3>
                <span className="text-neon-green text-[10px] font-black bg-neon-green/10 border border-neon-green/30 px-4 py-1.5 rounded-lg uppercase tracking-widest shadow-[0_0_10px_rgba(74,222,128,0.1)]">94% Similarity Match | Source: Pump P-204</span>
              </div>
              <div className="p-8 text-zinc-400 space-y-6 text-[10px] font-bold uppercase tracking-widest">
                <div className="flex flex-col gap-2">
                  <span className="font-black text-zinc-600 tracking-[0.2em]">ROOT CAUSE ANALYSIS:</span> 
                  <p className="text-zinc-200 text-sm font-black italic tracking-tighter">UPSTREAM VALVE PARTIALLY CLOSED.</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-black text-zinc-600 tracking-[0.2em]">TECHNICAL RESOLUTION:</span> 
                  <p className="text-zinc-200 text-sm font-black italic tracking-tighter">OPEN VALVE V-12 AND PERFORM AIR PURGE.</p>
                </div>
                <div className="flex flex-col gap-2 pt-6 border-t border-zinc-800">
                  <span className="font-black text-zinc-600 tracking-[0.2em]">KNOWLEDGE AUTHOR:</span> 
                  <p className="text-neon-green text-sm font-black italic tracking-tighter cursor-pointer hover:text-white transition-colors">HASSAN B. (TRUST SCORE 94/100)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-12 border-t border-zinc-800">
            <h2 className="text-4xl font-black text-zinc-100 uppercase italic tracking-tighter">
              Impact: MTTR drops from <span className="text-red-500">6h</span> to <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.3)]">45m</span>.
            </h2>
          </div>
        </div>
      )}
    </div>
  );
}
