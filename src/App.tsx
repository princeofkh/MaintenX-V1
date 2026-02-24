/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import CaptureKnowledge from './pages/CaptureKnowledge';
import Dashboard from './pages/Dashboard';
import Validations from './pages/Validations';
import Search from './pages/Search';
import Marketplace from './pages/Marketplace';
import SkillsMatrix from './pages/SkillsMatrix';
import { ShieldCheck } from 'lucide-react';

function NavLink({ to, children }: { to: string, children: React.ReactNode }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link 
      to={to} 
      className={`transition-all duration-200 px-3 py-1 rounded-md border ${
        isActive 
          ? 'text-neon-green border-neon-green/30 bg-neon-green/5 font-bold shadow-[0_0_10px_rgba(74,222,128,0.1)]' 
          : 'text-zinc-500 border-transparent hover:text-zinc-100 hover:border-zinc-800'
      }`}
    >
      {children}
    </Link>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-industrial-dark text-zinc-100 font-sans selection:bg-neon-green/30">
      <header className="border-b border-zinc-800 bg-industrial-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-neon-green font-black text-2xl tracking-tighter uppercase italic">
            <ShieldCheck className="w-8 h-8 drop-shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
            MaintenX
          </Link>
          <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/capture">Capture</NavLink>
            <NavLink to="/skills">Skills Matrix</NavLink>
            <NavLink to="/validations">Validations</NavLink>
            <NavLink to="/search">Search</NavLink>
            <NavLink to="/marketplace">Marketplace</NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-10">
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/capture" element={<CaptureKnowledge />} />
          <Route path="/skills" element={<SkillsMatrix />} />
          <Route path="/validations" element={<Validations />} />
          <Route path="/search" element={<Search />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

