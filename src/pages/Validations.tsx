import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, XCircle, ChevronRight, User } from 'lucide-react';

const MOCK_VALIDATIONS = [
  {
    id: 'VAL-1042',
    equipment: 'Centrifugal Pump P-204',
    symptom: 'Abnormal cavitation noise and reduced flow.',
    root_cause: 'Upstream valve partially closed.',
    applied_solution: 'Opened valve V-12 and performed air purge.',
    real_mttr: '45 mins',
    parts_used: 'None',
    technical_score: 92,
    validation_status: 'HUMAN VALIDATION REQUIRED',
    justification: 'Good technical depth, but "air purge" procedure could be specified for junior techs.',
    author: 'Hassan B.',
    date: '2 hours ago'
  },
  {
    id: 'VAL-1043',
    equipment: 'Conveyor Belt CB-05',
    symptom: 'Belt slipping under heavy load.',
    root_cause: 'Tensioner loose.',
    applied_solution: 'Tightened tensioner.',
    real_mttr: '10 mins',
    parts_used: 'None',
    technical_score: 65,
    validation_status: 'EXPERT VALIDATION REQUIRED',
    justification: 'Solution lacks "How" and "Why". Does not specify tensioning torque or safety checks.',
    author: 'Youssef A.',
    date: '5 hours ago'
  }
];

export default function Validations() {
  const [validations, setValidations] = useState(MOCK_VALIDATIONS);

  const handleAction = (id: string, action: 'approve' | 'reject' | 'expert') => {
    setValidations(prev => prev.filter(v => v.id !== id));
    // In a real app, this would call an API
  };

  if (validations.length === 0) {
    return (
      <div className="max-w-5xl mx-auto space-y-10">
        <header>
          <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
            Pending <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Validations</span>
          </h1>
          <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Layer 4: Reputation & Trust Score Management</p>
        </header>
        <div className="bg-industrial-card border border-zinc-800 rounded-xl p-20 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-neon-green/20"></div>
          <ShieldCheck className="w-20 h-20 text-zinc-800 mb-8" />
          <h2 className="text-2xl font-black text-zinc-100 uppercase italic tracking-tighter">Queue Cleared</h2>
          <p className="text-zinc-500 mt-4 max-w-md font-bold uppercase tracking-widest text-[10px] leading-relaxed">There are no pending cases to validate at the moment. Good job keeping the knowledge base clean.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <header>
        <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
          Pending <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Validations</span>
        </h1>
        <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Layer 4: Reputation & Trust Score Management</p>
      </header>

      <div className="space-y-8">
        {validations.map((val) => (
          <div key={val.id} className="bg-industrial-card border border-zinc-800 rounded-xl overflow-hidden flex flex-col md:flex-row relative group hover:border-zinc-700 transition-all">
            <div className="absolute top-0 left-0 w-1 h-full bg-neon-green/20"></div>
            
            {/* Left side: Score & Status */}
            <div className={`md:w-72 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-zinc-800 ${
              val.validation_status.includes('HUMAN') ? 'bg-blue-500/5' : 'bg-neon-yellow/5'
            }`}>
              <div className={`flex flex-col items-center justify-center w-24 h-24 rounded-xl border-2 mb-6 ${
                val.validation_status.includes('HUMAN') ? 'border-blue-500/30 text-blue-400 bg-blue-500/10' : 'border-neon-yellow/30 text-neon-yellow bg-neon-yellow/10 shadow-[0_0_15px_rgba(250,204,21,0.1)]'
              }`}>
                <span className="text-3xl font-black italic">{val.technical_score}</span>
                <span className="text-[8px] font-black uppercase tracking-widest opacity-80 mt-1">Score</span>
              </div>
              <span className={`text-center text-[10px] font-black px-4 py-2 rounded-lg border uppercase tracking-widest ${
                val.validation_status.includes('HUMAN') ? 'bg-blue-500/10 text-blue-400 border-blue-500/30' : 'bg-neon-yellow/10 text-neon-yellow border-neon-yellow/30'
              }`}>
                {val.validation_status}
              </span>
            </div>

            {/* Right side: Content */}
            <div className="flex-1 p-8 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-zinc-100 uppercase italic tracking-tighter group-hover:text-neon-green transition-colors">{val.equipment}</h3>
                  <div className="flex items-center gap-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-2">
                    <User className="w-3 h-3" /> {val.author} <span className="opacity-30">•</span> {val.date}
                  </div>
                </div>
                <span className="text-[10px] font-black text-zinc-600 bg-industrial-dark px-3 py-1 rounded-lg border border-zinc-800 uppercase tracking-widest">{val.id}</span>
              </div>

              <div className="space-y-6 text-[10px] font-bold uppercase tracking-wider flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <span className="text-zinc-600 block mb-2 font-black tracking-widest">Symptom / Failure Mode</span>
                    <p className="text-zinc-200 leading-relaxed">{val.symptom}</p>
                  </div>
                  <div>
                    <span className="text-zinc-600 block mb-2 font-black tracking-widest">Root Cause Analysis</span>
                    <p className="text-zinc-200 leading-relaxed">{val.root_cause}</p>
                  </div>
                </div>
                <div>
                  <span className="text-zinc-600 block mb-2 font-black tracking-widest">Applied Technical Solution</span>
                  <p className="text-zinc-200 leading-relaxed">{val.applied_solution}</p>
                </div>
                <div className="bg-industrial-dark/50 rounded-xl p-5 border border-zinc-800 mt-6">
                  <span className="text-neon-green block mb-2 font-black tracking-[0.2em]">AI VALIDATION LOG:</span>
                  <p className="text-zinc-400 leading-relaxed">{val.justification}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 mt-8 pt-8 border-t border-zinc-800">
                <button 
                  onClick={() => handleAction(val.id, 'approve')}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-neon-green hover:bg-white text-industrial-dark px-8 py-3.5 rounded-xl font-black text-xs uppercase italic tracking-widest transition-all shadow-[0_0_15px_rgba(74,222,128,0.1)]"
                >
                  <CheckCircle2 className="w-4 h-4" /> Approve Card
                </button>
                {val.validation_status.includes('HUMAN') && (
                  <button 
                    onClick={() => handleAction(val.id, 'expert')}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-industrial-dark hover:bg-zinc-800 text-zinc-100 px-8 py-3.5 rounded-xl font-black text-xs uppercase italic tracking-widest transition-all border border-zinc-800"
                  >
                    <AlertTriangle className="w-4 h-4 text-neon-yellow" /> Escalate
                  </button>
                )}
                <button 
                  onClick={() => handleAction(val.id, 'reject')}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-red-500/5 hover:bg-red-500/10 text-red-500 px-8 py-3.5 rounded-xl font-black text-xs uppercase italic tracking-widest transition-all border border-red-500/20"
                >
                  <XCircle className="w-4 h-4" /> Reject
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
