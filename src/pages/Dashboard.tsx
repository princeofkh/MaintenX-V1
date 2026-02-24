import React from 'react';
import { ShieldCheck, TrendingDown, DollarSign, RefreshCw, Clock, Activity, CheckCircle, Award, AlertTriangle, Users, BookOpen } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Link } from 'react-router-dom';

const MTTR_TREND_DATA = [
  { month: 'Jan', mttr: 4.2 },
  { month: 'Feb', mttr: 3.8 },
  { month: 'Mar', mttr: 3.5 },
  { month: 'Apr', mttr: 3.1 },
  { month: 'May', mttr: 2.8 },
  { month: 'Jun', mttr: 2.4 },
];

const SKILLS_COVERAGE = [
  { eq: 'Centrifugal Pumps', coverage: 85, status: 'good' },
  { eq: 'Sulzer Compressors', coverage: 40, status: 'critical' },
  { eq: 'Conveyor Belts', coverage: 92, status: 'good' },
  { eq: 'HVAC Systems', coverage: 60, status: 'warning' },
];

const LEADERBOARD = [
  { rank: 1, name: 'Hassan Benali', score: 94, interventions: 247, badges: 3 },
  { rank: 2, name: 'Julian Reyes', score: 98, interventions: 310, badges: 4 },
  { rank: 3, name: 'Zoe Harrington', score: 95, interventions: 420, badges: 2 },
];

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-zinc-100 italic uppercase">
            MaintenX <span className="text-neon-green drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]">Command Center</span>
          </h1>
          <p className="text-zinc-500 mt-2 font-bold uppercase tracking-widest text-xs">Operational Memory & Intelligence Layer</p>
        </div>
        <Link 
          to="/capture" 
          className="bg-neon-green hover:bg-white text-industrial-dark px-8 py-3 rounded-xl font-black text-sm uppercase italic transition-all shadow-[0_0_20px_rgba(74,222,128,0.2)] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)]"
        >
          + New Field Action
        </Link>
      </header>

      {/* LAYER 1: Operational Efficiency & ROI (CFO/DG View) */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-zinc-800"></div>
          <h2 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="text-neon-green">01</span> Operational Efficiency & ROI
          </h2>
          <div className="h-px flex-1 bg-zinc-800"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 relative overflow-hidden group hover:border-neon-green/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><TrendingDown className="w-16 h-16 text-neon-green" /></div>
            <div className="text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-widest">MTTR Delta</div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-neon-green italic tracking-tighter">↓ 35%</span>
            </div>
            <p className="text-[10px] text-zinc-600 mt-4 font-bold uppercase tracking-wider">Reduction in repair time</p>
          </div>
          
          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 relative overflow-hidden group hover:border-neon-green/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><DollarSign className="w-16 h-16 text-neon-green" /></div>
            <div className="text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-widest">Avoided Cost</div>
            <div className="text-5xl font-black text-neon-green italic tracking-tighter">$1.2M</div>
            <p className="text-[10px] text-zinc-600 mt-4 font-bold uppercase tracking-wider">Savings from uptime</p>
          </div>

          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 relative overflow-hidden group hover:border-neon-green/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><RefreshCw className="w-16 h-16 text-neon-green" /></div>
            <div className="text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-widest">Knowledge Reuse</div>
            <div className="text-5xl font-black text-neon-yellow italic tracking-tighter">68%</div>
            <p className="text-[10px] text-zinc-600 mt-4 font-bold uppercase tracking-wider">Intervention efficiency</p>
          </div>

          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 relative overflow-hidden group hover:border-neon-green/30 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Clock className="w-16 h-16 text-neon-green" /></div>
            <div className="text-[10px] font-black text-zinc-500 mb-4 uppercase tracking-widest">MTBF Avg</div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-zinc-100 italic tracking-tighter">142</span>
              <span className="text-sm text-zinc-500 font-bold ml-1 uppercase">Days</span>
            </div>
            <p className="text-[10px] text-zinc-600 mt-4 font-bold uppercase tracking-wider">Time between failures</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LAYER 2: Real-Time Intelligence */}
        <section className="space-y-6">
          <h2 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="text-neon-green">02</span> Real-Time Intelligence
          </h2>
          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 h-full">
            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="bg-industrial-dark/50 border border-zinc-800 rounded-xl p-6">
                <div className="text-[10px] text-zinc-500 mb-2 font-bold uppercase tracking-widest">First-Time Fix</div>
                <div className="text-3xl font-black text-neon-green italic tracking-tighter">89%</div>
              </div>
              <div className="bg-industrial-dark/50 border border-zinc-800 rounded-xl p-6">
                <div className="text-[10px] text-zinc-500 mb-2 font-bold uppercase tracking-widest">Success Stories</div>
                <div className="text-3xl font-black text-neon-yellow italic tracking-tighter">342</div>
              </div>
            </div>
            <h3 className="text-[10px] font-black text-zinc-500 mb-6 uppercase tracking-widest">MTTR Trend Analysis</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MTTR_TREND_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a202c" vertical={false} />
                  <XAxis dataKey="month" stroke="#4a5568" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#4a5568" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0a0f14', border: '1px solid #2d3748', borderRadius: '8px', fontSize: '10px', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="mttr" stroke="#4ade80" strokeWidth={4} dot={{ r: 6, fill: '#4ade80', strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* LAYER 3: Dynamic Skills Matrix */}
        <section className="space-y-6">
          <h2 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
            <span className="text-neon-green">03</span> Dynamic Skills Matrix
          </h2>
          <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8 h-full flex flex-col">
            
            {/* Alerts */}
            <div className="flex gap-4 mb-10">
              <div className="flex-1 bg-red-500/5 border border-red-500/20 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-black text-red-400 uppercase tracking-widest">Certifications Expired</div>
                  <div className="text-[10px] text-red-500/60 font-bold uppercase mt-1">LOTO & Electrical Blocked</div>
                </div>
              </div>
              <div className="flex-1 bg-neon-yellow/5 border border-neon-yellow/20 rounded-xl p-4 flex items-start gap-3">
                <Users className="w-5 h-5 text-neon-yellow shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] font-black text-neon-yellow uppercase tracking-widest">Succession Risk</div>
                  <div className="text-[10px] text-neon-yellow/60 font-bold uppercase mt-1">Sulzer Expert Gap</div>
                </div>
              </div>
            </div>

            {/* Skill Coverage */}
            <h3 className="text-[10px] font-black text-zinc-500 mb-6 uppercase tracking-widest">Critical Skill Coverage</h3>
            <div className="space-y-6 flex-1">
              {SKILLS_COVERAGE.map((skill) => (
                <div key={skill.eq}>
                  <div className="flex justify-between text-[10px] mb-2 font-bold uppercase tracking-wider">
                    <span className="text-zinc-400">{skill.eq}</span>
                    <span className={skill.status === 'critical' ? 'text-red-500' : skill.status === 'warning' ? 'text-neon-yellow' : 'text-neon-green'}>
                      {skill.coverage}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-industrial-dark rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${skill.status === 'critical' ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : skill.status === 'warning' ? 'bg-neon-yellow shadow-[0_0_10px_rgba(250,204,21,0.5)]' : 'bg-neon-green shadow-[0_0_10px_rgba(74,222,128,0.5)]'}`}
                      style={{ width: `${skill.coverage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* LAYER 4: Reputation & Trust Score */}
      <section className="space-y-6 pb-12">
        <h2 className="text-xs font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
          <span className="text-neon-green">04</span> Reputation & Trust Score
        </h2>
        <div className="bg-industrial-card border border-zinc-800 rounded-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {LEADERBOARD.map((tech) => (
              <div key={tech.rank} className="bg-industrial-dark/50 border border-zinc-800 rounded-xl p-6 flex items-center gap-6 hover:border-neon-green/30 transition-all cursor-pointer group">
                <div className="relative w-20 h-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#1a202c" strokeWidth="8" />
                    <circle 
                      cx="50" cy="50" r="45" fill="none" stroke="#4ade80" strokeWidth="8" 
                      strokeDasharray="282.7" 
                      strokeDashoffset={282.7 * (1 - tech.score / 100)} 
                      strokeLinecap="round"
                      className="group-hover:stroke-neon-yellow transition-colors"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-black text-zinc-100 italic leading-none">{tech.score}</span>
                    <span className="text-[8px] text-zinc-500 uppercase font-black">TS</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-black text-zinc-100 text-lg uppercase italic tracking-tighter group-hover:text-neon-green transition-colors">{tech.name}</h3>
                  <div className="flex items-center gap-4 mt-2 text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    <span className="flex items-center gap-1.5"><BookOpen className="w-3 h-3 text-neon-green" /> {tech.interventions}</span>
                    <span className="flex items-center gap-1.5"><Award className="w-3 h-3 text-neon-yellow" /> {tech.badges} Badges</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
