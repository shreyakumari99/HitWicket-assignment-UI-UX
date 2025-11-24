import React from 'react';
import HeroSection from './components/HeroSection';
import StatsRadar from './components/RadarChart';
import AbilitiesSection from './components/AbilitiesSection';
import MatchHistory from './components/MatchHistory';
import StatsGrid from './components/StatsGrid';
import { MOCK_PLAYER } from './constants';
import { Crosshair, User, Settings, Database, Radio, Bell } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-pubg-dark text-gray-100 font-sans selection:bg-pubg-yellow selection:text-black overflow-x-hidden relative">
      
      {/* Screen Effects Overlay (Vignette & Scanlines) */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-20 crt-overlay"></div>
      <div className="fixed inset-0 pointer-events-none z-50 shadow-[inset_0_0_150px_rgba(0,0,0,1)]"></div>

      {/* Game HUD Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#050505]/90 border-b border-white/10 h-20 backdrop-blur-md">
        <div className="container mx-auto px-6 h-full flex items-center justify-between relative">
          
          {/* HUD Lines */}
          <div className="absolute bottom-0 left-0 h-[1px] w-20 bg-pubg-yellow shadow-[0_0_10px_#ffb400]"></div>
          <div className="absolute bottom-0 right-0 h-[1px] w-20 bg-pubg-yellow shadow-[0_0_10px_#ffb400]"></div>

          {/* Left: Branding */}
          <div className="flex items-center gap-8">
             <div className="flex items-center gap-2 text-pubg-yellow group cursor-pointer">
                 <div className="relative">
                    <Crosshair size={28} className="group-hover:rotate-90 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-pubg-yellow blur-md opacity-40 animate-pulse"></div>
                 </div>
                 <div className="flex flex-col">
                     <span className="font-display text-2xl font-bold tracking-tighter uppercase italic leading-none">Battle<span className="text-white">Cric</span></span>
                     <span className="text-[9px] font-mono text-gray-500 tracking-[0.3em] uppercase">Tactical Database</span>
                 </div>
             </div>
             
             <div className="hidden lg:flex items-center gap-1 ml-4">
               {['Lobby', 'Loadout', 'Stats', 'Store'].map((item, i) => (
                 <a key={item} href="#" className={`relative px-6 py-2 font-display text-lg uppercase tracking-wider skew-x-[-15deg] transition-all hover:bg-white/5 ${i === 2 ? 'text-pubg-yellow bg-white/5 border-b-2 border-pubg-yellow' : 'text-gray-400'}`}>
                   <span className="block skew-x-[15deg]">{item}</span>
                 </a>
               ))}
             </div>
          </div>

          {/* Right: Server Info & Currency */}
          <div className="flex items-center gap-8">
            <div className="hidden xl:flex flex-col items-end text-right">
              <div className="flex items-center gap-2 text-[10px] font-mono text-green-500">
                 <Radio size={12} className="animate-pulse" />
                 <span>ONLINE • ASIA-SE (54ms)</span>
              </div>
              <div className="text-[10px] text-gray-500 font-mono">v.4.2.1.0 // STABLE</div>
            </div>

            <div className="flex items-center gap-6 pl-6 border-l border-gray-800">
              <div className="flex flex-col items-end">
                 <span className="text-[9px] text-pubg-orange font-bold tracking-widest mb-[-2px]">BP CREDITS</span>
                 <span className="text-white font-display font-bold text-2xl leading-none text-glow">45,200</span>
              </div>
              
              <div className="flex items-center gap-4">
                 <button className="relative w-10 h-10 bg-[#1a1a1a] hover:bg-[#222] clip-tech-button flex items-center justify-center text-gray-400 hover:text-white transition-colors">
                     <Bell size={18} />
                     <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full shadow-[0_0_5px_red]"></span>
                 </button>
                 <button className="w-10 h-10 bg-pubg-yellow clip-tech-button flex items-center justify-center text-black font-bold hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,180,0,0.3)]">
                     <User size={20} />
                 </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 bg-camo-pattern min-h-screen pb-24 relative z-10">
        <HeroSection player={MOCK_PLAYER} />

        <div className="container mx-auto px-4 lg:px-8 -mt-20 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Column: Tactical Data */}
            <div className="lg:col-span-4 space-y-8">
              {/* Radar Chart Panel */}
              <div className="bg-[#0a0a0a] border border-white/10 relative p-1 backdrop-blur-sm">
                {/* Tech Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-pubg-yellow"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-pubg-yellow"></div>
                
                <div className="bg-[#080808] p-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none"></div>
                    
                    <div className="flex justify-between items-center mb-6 border-b border-[#222] pb-4">
                        <h3 className="text-xl font-display font-bold text-gray-200 uppercase italic">Attribute Hex</h3>
                        <span className="text-[10px] bg-gray-800 text-gray-300 px-2 py-1 font-mono">ID: HP-33</span>
                    </div>
                    
                    <StatsRadar />
                    
                    <div className="mt-6 grid grid-cols-2 gap-4 text-xs font-mono text-gray-500 pt-2">
                      <div className="bg-[#111] p-2 border-l-2 border-pubg-yellow">
                          <span className="block text-[9px] uppercase tracking-widest">Combat Class</span>
                          <span className="text-white font-bold">STRIKER</span>
                      </div>
                      <div className="bg-[#111] p-2 border-l-2 border-green-500">
                          <span className="block text-[9px] uppercase tracking-widest">Status</span>
                          <span className="text-white font-bold">HEALTHY</span>
                      </div>
                    </div>
                </div>
              </div>

              {/* Squad Invite Card */}
              <div className="group relative bg-pubg-yellow overflow-hidden cursor-pointer shadow-[0_0_20px_rgba(255,180,0,0.2)] hover:shadow-[0_0_30px_rgba(255,180,0,0.4)] transition-all">
                  <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                  <div className="absolute -right-4 -bottom-4 text-black/10">
                      <User size={100} />
                  </div>
                  
                  <div className="relative z-10 p-6">
                      <div className="flex items-start justify-between mb-2">
                          <span className="bg-black text-pubg-yellow text-[9px] font-black px-2 py-0.5 uppercase">Priority</span>
                      </div>
                      <h4 className="font-display font-black text-3xl text-black uppercase italic leading-none mb-1">Invite to<br/>Squad</h4>
                      <p className="text-black/70 text-sm font-bold font-mono">looking for competitive team</p>
                  </div>
                  <div className="bg-black p-3 flex justify-between items-center group-hover:bg-black/80 transition-colors">
                      <span className="text-pubg-yellow text-xs font-bold uppercase tracking-widest">Send Request</span>
                      <div className="w-6 h-6 bg-pubg-yellow rounded-full flex items-center justify-center text-black">
                          <span className="font-black text-xs">+</span>
                      </div>
                  </div>
              </div>
            </div>

            {/* Right Column: Detailed Stats */}
            <div className="lg:col-span-8 space-y-12">
                <StatsGrid stats={MOCK_PLAYER.careerStats} />
                <AbilitiesSection abilities={MOCK_PLAYER.abilities} />
                <MatchHistory matches={MOCK_PLAYER.recentMatches} />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] border-t border-[#222] py-8 text-center relative z-20">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-50">
            <p className="text-[10px] font-mono uppercase tracking-widest">
                © 2024 BattleCric System // All Rights Reserved
            </p>
            <div className="flex gap-4">
                <span className="text-[10px] font-mono uppercase hover:text-pubg-yellow cursor-pointer">Terms</span>
                <span className="text-[10px] font-mono uppercase hover:text-pubg-yellow cursor-pointer">Privacy</span>
                <span className="text-[10px] font-mono uppercase hover:text-pubg-yellow cursor-pointer">Support</span>
            </div>
        </div>
      </footer>
    </div>
  );
}