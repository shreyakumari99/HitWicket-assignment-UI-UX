import React from 'react';
import { PlayerProfile } from '../types';
import { Star, Shield, Crosshair, AlertTriangle, Zap, ChevronRight, Eye } from 'lucide-react';

interface HeroSectionProps {
  player: PlayerProfile;
}

const HeroSection: React.FC<HeroSectionProps> = ({ player }) => {
  return (
    <div className="relative w-full min-h-[90vh] flex flex-col justify-end bg-[#050505] overflow-hidden border-b border-[#333] group">
      
      {/* Dynamic Backgrounds */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599580434237-775c9d4695b7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-transparent"></div>
      <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none"></div>

      {/* Giant Watermark Text */}
      <div className="absolute top-20 right-0 font-display font-black text-[15rem] leading-none text-white opacity-[0.03] select-none pointer-events-none whitespace-nowrap z-0">
        HP-33 // ALL ROUNDER
      </div>

      <div className="relative z-20 container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-end gap-10 pb-16">
        
        {/* Left: Character Stats & Identity */}
        <div className="flex-1 mb-8 relative">
           
           {/* Decorative Lines */}
           <div className="absolute -left-8 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-pubg-yellow/50 to-transparent"></div>

           <div className="flex items-center gap-3 mb-4">
               <div className="flex items-center gap-1 bg-pubg-yellow/20 border border-pubg-yellow/50 text-pubg-yellow text-xs font-mono font-bold px-3 py-1 clip-tech-button backdrop-blur-md">
                   <Shield size={12} />
                   <span>SURVIVAL LVL {player.level}</span>
               </div>
               <div className="flex items-center gap-2 text-red-500 text-xs font-mono tracking-[0.2em] uppercase animate-pulse">
                   <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                   LIVE
               </div>
           </div>

           <h1 className="relative text-7xl md:text-9xl font-display font-bold uppercase italic text-white leading-[0.85] tracking-tight drop-shadow-[0_0_15px_rgba(0,0,0,1)]">
               <span className="block text-stroke-white opacity-50 text-[0.5em] tracking-widest mb-[-10px]">Operative</span>
               {player.name.split(' ')[0]} 
               <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-pubg-yellow via-white to-pubg-yellow bg-[length:200%_auto] animate-pulse">
                   {player.name.split(' ')[1]}
               </span>
           </h1>
           
           {/* XP / Season Pass Bar */}
           <div className="mt-10 max-w-md p-4 bg-black/40 border border-white/10 backdrop-blur-sm clip-tech-card relative group hover:border-pubg-yellow/30 transition-colors">
               <div className="absolute -left-1 top-4 bottom-4 w-1 bg-pubg-yellow"></div>
               <div className="flex justify-between text-xs font-mono text-pubg-yellow mb-2 uppercase tracking-widest">
                   <span className="flex items-center gap-2"><Zap size={12} /> Season 12 Mastery</span>
                   <span>Tier 45</span>
               </div>
               <div className="w-full h-2 bg-gray-800 relative overflow-hidden">
                   {/* Striped Progress Bar */}
                   <div 
                     className="h-full bg-pubg-orange relative"
                     style={{ width: `${(player.xp / player.xpMax) * 100}%`, backgroundImage: 'linear-gradient(45deg,rgba(0,0,0,0.2) 25%,transparent 25%,transparent 50%,rgba(0,0,0,0.2) 50%,rgba(0,0,0,0.2) 75%,transparent 75%,transparent)', backgroundSize: '10px 10px' }}
                   >
                       <div className="absolute right-0 top-0 bottom-0 w-2 bg-white shadow-[0_0_10px_#fff]"></div>
                   </div>
               </div>
               <p className="mt-2 text-[10px] text-gray-500 font-mono flex justify-between">
                   <span>{player.xp} XP</span>
                   <span>{player.xpMax} XP</span>
               </p>
           </div>
           
           {/* Actions */}
           <div className="mt-10 flex flex-wrap gap-4">
               <button className="group relative bg-pubg-yellow text-black font-display font-bold text-xl px-12 py-4 clip-tech-button overflow-hidden transition-transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(255,180,0,0.4)]">
                   <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
                   <span className="relative z-10 flex items-center gap-2 uppercase italic tracking-wider">
                      Start Match <ChevronRight size={20} />
                   </span>
               </button>
               
               <button className="group relative border border-gray-600 text-gray-300 font-display font-bold text-xl px-8 py-4 clip-tech-button hover:border-white hover:text-white transition-all uppercase italic bg-black/50 backdrop-blur-sm">
                   <span className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                   Loadout
               </button>
           </div>
        </div>

        {/* Center: Character Model */}
        <div className="flex-1 h-[500px] md:h-[700px] relative flex items-end justify-center z-10 pointer-events-none">
             {/* Behind Character Glow */}
             <div className="absolute bottom-0 w-[500px] h-[500px] bg-pubg-orange/10 rounded-full blur-[100px]"></div>

             {/* Character Image */}
             <img 
                src={player.image} 
                alt={player.name}
                className="h-full object-cover md:object-contain filter grayscale-[20%] contrast-125 drop-shadow-[0_0_30px_rgba(0,0,0,0.8)] mask-image-gradient transition-transform duration-700 hover:scale-105"
             />
             
             {/* Floating Rating Badge */}
             <div className="absolute top-1/4 right-0 md:right-10 animate-bounce-slow">
                 <div className="w-24 h-24 bg-black/60 backdrop-blur-md border border-pubg-yellow/50 flex items-center justify-center transform rotate-45 shadow-[0_0_20px_rgba(255,180,0,0.2)]">
                     <div className="transform -rotate-45 text-center">
                         <span className="block text-4xl font-display font-bold text-white text-glow">{player.overallRating}</span>
                         <span className="block text-[8px] font-bold text-pubg-yellow uppercase tracking-widest">OVR Rating</span>
                     </div>
                 </div>
             </div>
        </div>

        {/* Right: Floating Stats HUD */}
        <div className="hidden md:flex flex-col gap-4 mb-12 w-64 z-20">
            <div className="flex justify-end mb-2 text-xs font-mono text-gray-400">
               <span className="flex items-center gap-2 bg-black/50 px-2 py-1"><Eye size={12}/> SPECTATING</span>
            </div>
            <StatCard 
              icon={<Crosshair size={14} />} 
              label="Headshot %" 
              value="42.5%" 
              color="text-pubg-orange" 
              borderColor="border-pubg-orange"
            />
            <StatCard 
              icon={<Shield size={14} />} 
              label="Armor Grade" 
              value="LVL 3" 
              color="text-white" 
              borderColor="border-white"
            />
            <StatCard 
              icon={<AlertTriangle size={14} />} 
              label="Avg Survival" 
              value="18.4m" 
              color="text-pubg-yellow" 
              borderColor="border-pubg-yellow"
            />
        </div>

      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color, borderColor }: any) => (
  <div className={`bg-[#0a0a0a]/90 backdrop-blur border-l-4 ${borderColor} p-4 clip-slant-right relative group overflow-hidden`}>
      <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
      <div className="relative z-10">
        <div className="text-[10px] text-gray-500 uppercase font-bold flex items-center gap-2 mb-1 tracking-widest">
            {icon} {label}
        </div>
        <div className={`text-3xl font-display font-bold ${color} italic`}>{value}</div>
      </div>
  </div>
);

export default HeroSection;