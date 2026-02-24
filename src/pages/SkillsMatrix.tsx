import React, { useState } from 'react';
import { ShieldAlert, BookOpen, AlertTriangle, Users, CheckCircle2, XCircle, Clock, PlayCircle, FileCheck } from 'lucide-react';

const TECHNICIANS = [
  {
    id: 1,
    name: 'Hassan Benali',
    role: 'Senior Tech',
    skills: {
      'Centrifugal Pumps': { level: 'Expert', type: 'equipment' },
      'Sulzer Compressors': { level: 'Confirmed', type: 'equipment' },
      'Vibration Analysis': { level: 'Expert', type: 'equipment' },
      'LOTO': { level: 'Valid', expires: '2027-05-12', type: 'cert' },
      'Electrical Hab.': { level: 'Valid', expires: '2026-11-30', type: 'cert' }
    }
  },
  {
    id: 2,
    name: 'Youssef Amrani',
    role: 'Maintenance Tech',
    skills: {
      'Centrifugal Pumps': { level: 'Confirmed', type: 'equipment' },
      'Sulzer Compressors': { level: 'Untrained', type: 'equipment' },
      'Vibration Analysis': { level: 'Basic', type: 'equipment' },
      'LOTO': { level: 'Valid', expires: '2026-08-15', type: 'cert' },
      'Electrical Hab.': { level: 'Valid', expires: '2026-09-20', type: 'cert' }
    }
  },
  {
    id: 3,
    name: 'Rachid Tazi',
    role: 'Maintenance Tech',
    skills: {
      'Centrifugal Pumps': { level: 'Basic', type: 'equipment' },
      'Sulzer Compressors': { level: 'Expert', type: 'equipment' },
      'Vibration Analysis': { level: 'Untrained', type: 'equipment' },
      'LOTO': { level: 'Expired', expires: '2025-12-01', type: 'cert' },
      'Electrical Hab.': { level: 'Untrained', type: 'cert' }
    }
  }
];

const TRAINING_PLAN = [
  {
    id: 't1',
    title: 'LOTO Safety Refresher',
    reason: '1 technician expired, 2 expiring in 90 days',
    type: 'Compliance',
    duration: '8 mins',
    modules: 1
  },
  {
    id: 't2',
    title: 'Sulzer Compressor Diagnostics',
    reason: 'Succession Risk: Only 1 Expert available on site',
    type: 'Equipment',
    duration: '15 mins',
    modules: 3
  },
  {
    id: 't3',
    title: 'Vibration Analysis Basics',
    reason: 'Recurring failures in Sector B (Pump P-204)',
    type: 'Technical',
    duration: '12 mins',
    modules: 2
  }
];

const getStatusStyle = (level: string) => {
  switch (level) {
    case 'Expert': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    case 'Confirmed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    case 'Basic': return 'bg-zinc-800 text-zinc-300 border-zinc-700';
    case 'Valid': return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
    case 'Expired': return 'bg-red-500/20 text-red-400 border-red-500/30';
    case 'Untrained': return 'bg-zinc-900 text-zinc-600 border-zinc-800 border-dashed';
    default: return 'bg-zinc-900 text-zinc-600 border-zinc-800';
  }
};

export default function SkillsMatrix() {
  const [showBlockedModal, setShowBlockedModal] = useState(false);
  const [showMicroLearning, setShowMicroLearning] = useState(false);

  const handleStartLearning = () => {
    setShowBlockedModal(false);
    setShowMicroLearning(true);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
            Dynamic <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Skills Matrix</span>
          </h1>
          <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Layer 2: Real-time team readiness & compliance</p>
        </div>
        <button 
          onClick={() => setShowBlockedModal(true)}
          className="bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20 px-6 py-3 rounded-xl font-black text-xs uppercase italic tracking-widest transition-all flex items-center gap-3 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
        >
          <ShieldAlert className="w-4 h-4" />
          Simulate Pre-Task Block
        </button>
      </header>

      {/* Manager Summary KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-industrial-card border border-zinc-800 rounded-xl p-6 flex items-start gap-5 group hover:border-neon-green/30 transition-colors">
          <div className="p-4 bg-neon-green/5 rounded-xl text-neon-green border border-neon-green/20">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-black text-zinc-100 italic tracking-tighter">85%</div>
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Qualified for Current WOs</div>
          </div>
        </div>
        <div className="bg-industrial-card border border-zinc-800 rounded-xl p-6 flex items-start gap-5 group hover:border-red-500/30 transition-colors">
          <div className="p-4 bg-red-500/5 rounded-xl text-red-500 border border-red-500/20">
            <XCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-black text-red-500 italic tracking-tighter">1 Expired</div>
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">LOTO Certification (R. Tazi)</div>
          </div>
        </div>
        <div className="bg-industrial-card border border-zinc-800 rounded-xl p-6 flex items-start gap-5 group hover:border-neon-yellow/30 transition-colors">
          <div className="p-4 bg-neon-yellow/5 rounded-xl text-neon-yellow border border-neon-yellow/20">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-3xl font-black text-neon-yellow italic tracking-tighter">High Risk</div>
            <div className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Succession: Sulzer Compressors</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Skills Matrix Table */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-industrial-card border border-zinc-800 rounded-xl overflow-hidden">
            <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
              <h2 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Team Readiness Matrix</h2>
              <div className="flex gap-4 text-[8px] font-black text-zinc-600 uppercase tracking-widest">
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_5px_#4ade80]"></div> Expert</span>
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_5px_#3b82f6]"></div> Confirmed</span>
                <span className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_5px_#ef4444]"></div> Expired</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-industrial-dark/50">
                    <th className="p-5 text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800">Technician</th>
                    <th className="p-5 text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800 text-center">C. Pumps</th>
                    <th className="p-5 text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800 text-center">Compressors</th>
                    <th className="p-5 text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800 text-center">LOTO</th>
                    <th className="p-5 text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800 text-center">Electrical</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {TECHNICIANS.map((tech) => (
                    <tr key={tech.id} className="hover:bg-industrial-dark/50 transition-colors group">
                      <td className="p-5">
                        <div className="font-black text-zinc-200 uppercase italic tracking-tighter group-hover:text-neon-green transition-colors">{tech.name}</div>
                        <div className="text-[10px] text-zinc-600 font-bold uppercase mt-0.5">{tech.role}</div>
                      </td>
                      <td className="p-5 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(tech.skills['Centrifugal Pumps'].level)}`}>
                          {tech.skills['Centrifugal Pumps'].level}
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(tech.skills['Sulzer Compressors'].level)}`}>
                          {tech.skills['Sulzer Compressors'].level}
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(tech.skills['LOTO'].level)}`}>
                            {tech.skills['LOTO'].level}
                          </span>
                          {tech.skills['LOTO'].expires && (
                            <span className="text-[8px] text-zinc-600 font-bold uppercase">{tech.skills['LOTO'].expires}</span>
                          )}
                        </div>
                      </td>
                      <td className="p-5 text-center">
                        <div className="flex flex-col items-center gap-1.5">
                          <span className={`inline-flex items-center justify-center px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(tech.skills['Electrical Hab.'].level)}`}>
                            {tech.skills['Electrical Hab.'].level}
                          </span>
                          {tech.skills['Electrical Hab.'].expires && (
                            <span className="text-[8px] text-zinc-600 font-bold uppercase">{tech.skills['Electrical Hab.'].expires}</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Priority Training Plan */}
        <div className="space-y-8">
          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/20"></div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-3">
                <BookOpen className="w-4 h-4 text-blue-400" />
                Priority Training Plan
              </h2>
            </div>
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider mb-8 leading-relaxed">
              Micro-learning modules suggested based on actual equipment failures and current skill gaps.
            </p>
            
            <div className="space-y-5">
              {TRAINING_PLAN.map((plan) => (
                <div key={plan.id} className="bg-industrial-dark/50 border border-zinc-800 rounded-xl p-5 hover:border-blue-500/30 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-black text-zinc-200 text-xs uppercase italic tracking-tighter group-hover:text-blue-400 transition-colors">{plan.title}</h3>
                    <span className="text-[8px] font-black bg-zinc-900 text-zinc-500 px-2 py-1 rounded-lg border border-zinc-800 flex items-center gap-1.5 uppercase tracking-widest">
                      <Clock className="w-3 h-3" /> {plan.duration}
                    </span>
                  </div>
                  <p className="text-[10px] text-neon-yellow/80 font-bold uppercase tracking-wider mb-4 flex items-start gap-2 leading-relaxed">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    {plan.reason}
                  </p>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-800">
                    <span className="text-[8px] font-black text-zinc-600 uppercase tracking-widest">{plan.type} • {plan.modules} Modules</span>
                    <button className="text-[10px] font-black text-blue-400 hover:text-white flex items-center gap-2 uppercase italic tracking-widest transition-colors">
                      Assign <Users className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Blocked Intervention Modal (Pre-Task Validation) */}
      {showBlockedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-industrial-dark/95 backdrop-blur-xl">
          <div className="w-[380px] bg-industrial-card rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800 relative animate-in zoom-in duration-300">
            {/* Phone Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-xl z-10"></div>
            
            <div className="bg-industrial-dark rounded-[2rem] h-[680px] overflow-hidden flex flex-col relative pt-12 border border-zinc-800">
              <button 
                onClick={() => setShowBlockedModal(false)}
                className="absolute top-6 right-8 text-zinc-600 hover:text-white z-10 transition-colors"
              >
                <XCircle className="w-6 h-6" />
              </button>

              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-8 border border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]">
                  <AlertTriangle className="w-12 h-12 text-red-500" />
                </div>
                <h2 className="text-3xl font-black text-red-500 mb-2 uppercase italic tracking-tighter">
                  Access Denied
                </h2>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-10">Pre-Task Validation Failed</p>
                
                <div className="w-full bg-industrial-card border border-zinc-800 rounded-xl p-6 text-left space-y-5 mb-10">
                  <div>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest block mb-2">Work Order ID</span>
                    <span className="text-zinc-200 font-black uppercase italic tracking-tighter text-sm">WO-9921: High Voltage Intervention</span>
                  </div>
                  <div>
                    <span className="text-zinc-600 text-[10px] font-black uppercase tracking-widest block mb-2">Critical Block Reason</span>
                    <span className="text-red-500 font-black uppercase italic tracking-tighter text-sm flex items-center gap-2">
                      <XCircle className="w-4 h-4" /> LOTO Certification Expired
                    </span>
                    <span className="text-zinc-600 text-[10px] font-bold uppercase mt-2 block italic">Expired on: 2025-12-01 (-14 months)</span>
                  </div>
                </div>

                <div className="w-full space-y-4">
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-4">Required Action to Unblock:</p>
                  <button 
                    onClick={handleStartLearning}
                    className="w-full bg-blue-600 hover:bg-white text-white hover:text-industrial-dark font-black py-5 rounded-xl transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/20 uppercase italic text-xs tracking-widest"
                  >
                    <PlayCircle className="w-5 h-5" />
                    Start 8-Min Micro-Learning
                  </button>
                  <button 
                    onClick={() => setShowBlockedModal(false)}
                    className="w-full bg-transparent text-zinc-600 hover:text-zinc-400 font-black py-3 rounded-xl transition-colors uppercase tracking-widest text-[10px]"
                  >
                    Cancel Intervention
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Micro-Learning Modal */}
      {showMicroLearning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-industrial-dark/95 backdrop-blur-xl">
          <div className="w-[380px] bg-industrial-card rounded-[2.5rem] p-2 shadow-2xl border-4 border-zinc-800 relative animate-in slide-in-from-bottom-8 duration-300">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-800 rounded-b-xl z-10"></div>
            
            <div className="bg-industrial-dark rounded-[2rem] h-[680px] overflow-hidden flex flex-col relative pt-12 border border-zinc-800">
              <div className="px-8 pb-6 border-b border-zinc-800">
                <h3 className="text-lg font-black text-zinc-100 uppercase italic tracking-tighter">LOTO Safety Refresher</h3>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Module 1 of 1 • 8 mins</p>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Video Placeholder */}
                <div className="w-full aspect-video bg-industrial-card rounded-xl border border-zinc-800 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer">
                  <img src="https://picsum.photos/seed/loto/400/225" alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-30 transition-opacity" referrerPolicy="no-referrer" />
                  <PlayCircle className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform" />
                </div>

                <div className="space-y-6">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] flex items-center gap-3">
                    <FileCheck className="w-4 h-4 text-blue-400" />
                    Knowledge Assessment
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="bg-industrial-card border border-zinc-800 rounded-xl p-6">
                      <p className="text-xs font-bold text-zinc-300 mb-5 leading-relaxed">1. What is the first step in the LOTO procedure?</p>
                      <div className="space-y-3">
                        <label className="flex items-center gap-4 p-4 rounded-xl border border-zinc-800 hover:border-zinc-700 cursor-pointer transition-colors group">
                          <input type="radio" name="q1" className="w-4 h-4 text-blue-500 bg-industrial-dark border-zinc-800 focus:ring-blue-500" />
                          <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest group-hover:text-zinc-300">Apply the lock</span>
                        </label>
                        <label className="flex items-center gap-4 p-4 rounded-xl border border-blue-500/30 bg-blue-500/5 cursor-pointer group">
                          <input type="radio" name="q1" defaultChecked className="w-4 h-4 text-blue-500 bg-industrial-dark border-zinc-800 focus:ring-blue-500" />
                          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Notify affected employees</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 border-t border-zinc-800 bg-industrial-dark">
                <button 
                  onClick={() => {
                    setShowMicroLearning(false);
                    alert("Certification Updated! Intervention WO-9921 is now unblocked.");
                  }}
                  className="w-full bg-neon-green hover:bg-white text-industrial-dark font-black py-5 rounded-xl transition-all flex items-center justify-center gap-3 uppercase italic text-xs tracking-widest"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Complete & Unblock Task
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
