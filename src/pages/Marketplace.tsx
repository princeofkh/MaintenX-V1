import React, { useState } from 'react';
import { Search, Plus, HelpCircle, Settings, Bell, Filter, FileText, Edit2, MoreHorizontal, X, Wrench, Timer, Lightbulb, Zap, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'tech',
    title: 'Technicians',
    totalScore: '12,400 TS',
    count: '12 profiles',
    profiles: [
      { 
        id: 'p1', name: 'Hassan Benali', role: 'Mechanical Expert', date: 'Available Now', score: 92, color: 'bg-neon-green/10', text: 'text-neon-green',
        interventions: 247, fixRate: 89, successStories: 12,
        badges: [
          { name: 'Vibration Analysis Expert', icon: 'vibration' },
          { name: 'Safety Level 5', icon: 'safety' }
        ],
        topContribution: 'Bearing Alignment on T04',
        image: 'https://picsum.photos/seed/hassan/400/300'
      },
      { 
        id: 'p2', name: 'Clara Monroe', role: 'Electrical Tech', date: 'Available Tomorrow', score: 85, color: 'bg-neon-yellow/10', text: 'text-neon-yellow',
        interventions: 180, fixRate: 92, successStories: 8,
        badges: [
          { name: 'Safety Level 5', icon: 'safety' }
        ],
        topContribution: 'PLC Logic Optimization',
        image: 'https://picsum.photos/seed/clara/400/300'
      },
    ]
  },
  {
    id: 'eng',
    title: 'Engineers',
    totalScore: '15,600 TS',
    count: '8 profiles',
    profiles: [
      { 
        id: 'p3', name: 'Julian Reyes', role: 'Reliability Engineer', date: 'Available in 2 days', score: 98, color: 'bg-neon-green/10', text: 'text-neon-green',
        interventions: 310, fixRate: 95, successStories: 24,
        badges: [
          { name: 'Vibration Analysis Expert', icon: 'vibration' },
          { name: 'Safety Level 5', icon: 'safety' }
        ],
        topContribution: 'Root Cause Analysis on P-101',
        image: 'https://picsum.photos/seed/julian/400/300'
      },
    ]
  }
];

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<any>(null);

  const handleActionClick = (actionName: string) => {
    alert(`${actionName} feature is coming soon to the Marketplace!`);
  };

  return (
    <div className="min-h-screen bg-industrial-dark text-zinc-100 font-sans p-6">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search profiles..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-industrial-card border border-zinc-800 rounded-xl w-64 text-sm focus:outline-none focus:ring-1 focus:ring-neon-green/50"
            />
          </div>
          <button onClick={() => handleActionClick('Add Profile')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <Plus className="w-5 h-5 text-zinc-400" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => handleActionClick('Help')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <HelpCircle className="w-5 h-5 text-zinc-400" />
          </button>
          <button onClick={() => handleActionClick('Settings')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <Settings className="w-5 h-5 text-zinc-400" />
          </button>
          <button onClick={() => handleActionClick('Notifications')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <Bell className="w-5 h-5 text-zinc-400" />
          </button>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-zinc-800 cursor-pointer" onClick={() => handleActionClick('User Profile')}>
            <img src="https://picsum.photos/seed/user1/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-bold text-zinc-400 uppercase tracking-widest italic">Locate and organize talent</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => handleActionClick('Pipeline View')} className="px-6 py-2 bg-industrial-card border border-zinc-800 rounded-xl text-xs font-bold uppercase tracking-widest hover:border-neon-green/50 transition-colors">
            Pipeline
          </button>
          <button onClick={() => handleActionClick('Edit')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <Edit2 className="w-4 h-4 text-zinc-400" />
          </button>
          <button onClick={() => handleActionClick('Documents')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <FileText className="w-4 h-4 text-zinc-400" />
          </button>
          <button onClick={() => handleActionClick('Filter')} className="w-10 h-10 bg-industrial-card border border-zinc-800 rounded-xl flex items-center justify-center hover:border-neon-green/50 transition-colors">
            <Filter className="w-4 h-4 text-zinc-400" />
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-6 overflow-x-auto pb-8">
        {CATEGORIES.map((category) => (
          <div key={category.id} className="min-w-[320px] w-[320px] bg-industrial-card/50 rounded-2xl p-5 border border-zinc-800">
            {/* Column Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-neon-green shadow-[0_0_5px_#4ade80]"></div>
                  <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{category.title}</h2>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-lg font-black text-zinc-100 italic">{category.totalScore}</span>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase">{category.count}</span>
                </div>
              </div>
              <button onClick={() => handleActionClick('Add to ' + category.title)} className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center hover:border-neon-green/50 transition-colors">
                <Plus className="w-4 h-4 text-zinc-500" />
              </button>
            </div>

            {/* Cards */}
            <div className="space-y-4">
              {category.profiles.map((profile) => (
                <div 
                  key={profile.id} 
                  onClick={() => setSelectedProfile(profile)}
                  className={`bg-industrial-card border border-zinc-800 rounded-xl p-5 transition-all hover:border-neon-green/50 cursor-pointer group`}
                >
                  <div className="flex items-start justify-between mb-6">
                    <h3 className="font-black text-sm uppercase italic tracking-tighter text-zinc-300 group-hover:text-neon-green transition-colors">{profile.role}</h3>
                    <button onClick={(e) => { e.stopPropagation(); handleActionClick('More Options'); }} className="w-8 h-8 rounded-full hover:bg-zinc-800 transition-colors flex items-center justify-center">
                      <MoreHorizontal className="w-4 h-4 text-zinc-500" />
                    </button>
                  </div>
                  
                  {/* Progress lines mockup */}
                  <div className="flex gap-1 mb-6">
                    <div className="h-1 w-8 bg-neon-green rounded-full shadow-[0_0_5px_#4ade80]"></div>
                    <div className="h-1 w-8 bg-neon-green rounded-full shadow-[0_0_5px_#4ade80]"></div>
                    <div className="h-1 w-8 bg-zinc-800 rounded-full"></div>
                  </div>

                  <div className="flex items-end justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden border border-zinc-800">
                        <img 
                          src={profile.image} 
                          alt={profile.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-zinc-200 uppercase tracking-wider">{profile.name}</p>
                        <p className="text-[10px] text-zinc-500 font-medium uppercase">{profile.date}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-neon-green italic">{profile.score} TS</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Profile Modal (Technician Profile Card) */}
      {selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-industrial-dark/95 backdrop-blur-xl">
          <div className="relative w-full max-w-2xl animate-in zoom-in duration-300">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedProfile(null)}
              className="absolute -top-12 right-0 text-zinc-500 hover:text-neon-green transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
            >
              Close <X className="w-4 h-4" />
            </button>

            {/* THE TECHNICIAN PROFILE CARD (MATCHING IMAGE) */}
            <div className="cyber-border bg-industrial-card p-1 rounded-lg">
              <div className="bg-[#111820] border border-neon-green/20 rounded-lg overflow-hidden p-8">
                
                {/* Header */}
                <div className="text-center mb-8">
                  <h2 className="text-zinc-400 font-bold text-lg tracking-[0.2em] uppercase">Technician Profile Card</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  {/* Left: Profile Photo */}
                  <div className="relative">
                    <div className="aspect-square w-full max-w-[240px] mx-auto border-2 border-neon-green/50 p-1 rounded-sm">
                      <img 
                        src={selectedProfile.image} 
                        alt={selectedProfile.name} 
                        className="w-full h-full object-cover rounded-sm grayscale-[0.2] contrast-[1.1]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="mt-4 text-center">
                      <h3 className="text-zinc-100 font-black text-2xl uppercase tracking-tighter italic">{selectedProfile.name}</h3>
                      <p className="text-neon-green text-xs font-bold uppercase tracking-widest mt-1">{selectedProfile.role}</p>
                    </div>
                  </div>

                  {/* Right: Trust Score Gauge */}
                  <div className="flex flex-col items-center justify-center">
                    <div className="relative w-48 h-48">
                      {/* SVG Gauge */}
                      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                        {/* Background Arc */}
                        <circle cx="50" cy="50" r="40" fill="none" stroke="#1a202c" strokeWidth="10" strokeDasharray="188.5" strokeDashoffset="0" strokeLinecap="round" />
                        {/* Foreground Arc (Neon Green/Yellow Gradient) */}
                        <defs>
                          <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#facc15" />
                            <stop offset="100%" stopColor="#4ade80" />
                          </linearGradient>
                        </defs>
                        <circle 
                          cx="50" cy="50" r="40" fill="none" stroke="url(#gaugeGradient)" strokeWidth="10" 
                          strokeDasharray="251.2" 
                          strokeDashoffset={251.2 * (1 - (selectedProfile.score * 0.75) / 100)} 
                          strokeLinecap="round"
                          className="transition-all duration-1000 ease-out"
                        />
                      </svg>

                      {/* Inner Text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center mt-4">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Trust Score:</span>
                        <div className="flex items-baseline">
                          <span className="text-4xl font-black text-neon-yellow italic">{selectedProfile.score}</span>
                          <span className="text-lg text-zinc-500 font-bold ml-1">/100</span>
                        </div>
                      </div>
                    </div>

                    {/* Badges Section */}
                    <div className="mt-8 w-full">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Badges</span>
                        <div className="flex gap-1">
                          <ChevronLeft className="w-3 h-3 text-zinc-600 cursor-pointer" />
                          <ChevronRight className="w-3 h-3 text-zinc-600 cursor-pointer" />
                        </div>
                      </div>
                      <div className="flex justify-center gap-4">
                        {selectedProfile.badges.map((badge: any, idx: number) => (
                          <div key={idx} className="flex flex-col items-center group">
                            <div className="w-12 h-12 rounded-full border border-neon-yellow/30 bg-neon-yellow/5 flex items-center justify-center mb-2 group-hover:border-neon-yellow transition-colors shadow-[0_0_10px_rgba(250,204,21,0.1)]">
                              {badge.icon === 'vibration' ? <Zap className="w-6 h-6 text-neon-yellow" /> : <ShieldCheck className="w-6 h-6 text-neon-yellow" />}
                            </div>
                            <span className="text-[8px] font-bold text-zinc-500 uppercase text-center max-w-[60px] leading-tight">{badge.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom: Top Contribution */}
                <div className="mt-10">
                  <div className="bg-neon-green/5 border border-neon-green/20 rounded-lg p-4 relative overflow-hidden group hover:border-neon-green/40 transition-colors">
                    <div className="absolute top-0 left-0 w-1 h-full bg-neon-green"></div>
                    <span className="text-[10px] font-bold text-neon-green uppercase tracking-widest block mb-1">Top Contribution:</span>
                    <h4 className="text-neon-yellow font-black text-xl uppercase italic tracking-tighter">{selectedProfile.topContribution}</h4>
                  </div>
                </div>

              </div>
            </div>

            {/* Motivational Quote (Matching Image Style) */}
            <div className="mt-8 text-center px-10">
              <p className="text-zinc-500 text-sm italic">
                "It's not about how many hours you worked. It's about how many problems you solved. This is your 'Passport of Competence' based on verified data, not just claims."
              </p>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
