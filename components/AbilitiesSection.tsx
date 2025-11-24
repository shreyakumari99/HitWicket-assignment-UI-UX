import React from 'react';
import { PlayerProfile } from '../types';
import { Zap, Wind, Target, Box, Lock } from 'lucide-react';

interface AbilitiesProps {
  abilities: PlayerProfile['abilities'];
}

const Icons: Record<string, any> = {
  zap: Zap,
  wind: Wind,
  target: Target,
};

const AbilitiesSection: React.FC<AbilitiesProps> = ({ abilities }) => {
  return (
    <section className="py-8">
      <h2 className="text-3xl font-display font-bold text-white mb-8 uppercase italic flex items-center gap-3">
         <span className="w-3 h-8 bg-pubg-orange skew-x-[-15deg]"></span>
         <span className="text-glow">Tactical Perks</span>
         <span className="flex-1 h-px bg-[#333]"></span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {abilities.map((ability, index) => {
          const IconComponent = Icons[ability.icon] || Box;
          const isUltimate = ability.type === 'Ultimate';
          
          return (
            <div 
              key={index}
              className={`group relative bg-[#0f0f0f] border ${isUltimate ? 'border-pubg-yellow' : 'border-gray-800'} p-1 transition-all hover:-translate-y-1`}
            >
               {/* Inner Card */}
               <div className="h-full bg-[#141414] p-5 relative overflow-hidden clip-tech-card">
                   
                   {/* Background pattern */}
                   <div className="absolute inset-0 bg-hex-pattern opacity-10"></div>
                   
                   {/* Caution Stripe for Ultimate */}
                   {isUltimate && (
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[repeating-linear-gradient(45deg,#fca510,#fca510_2px,transparent_2px,transparent_8px)] opacity-50"></div>
                   )}

                   <div className="flex justify-between items-start mb-4 relative z-10">
                       <div className={`p-3 clip-tech-button ${isUltimate ? 'bg-pubg-yellow text-black' : 'bg-gray-800 text-gray-400'}`}>
                           <IconComponent size={24} strokeWidth={isUltimate ? 2.5 : 2} />
                       </div>
                       <div className="flex flex-col items-end">
                           <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 border ${isUltimate ? 'text-pubg-yellow border-pubg-yellow' : 'text-gray-600 border-gray-600'}`}>
                               {ability.type}
                           </span>
                           {isUltimate && <span className="text-[8px] text-pubg-yellow font-mono mt-1 animate-pulse">READY</span>}
                       </div>
                   </div>
                   
                   <div className="relative z-10 min-h-[80px]">
                       <h3 className={`font-display font-bold text-2xl uppercase italic mb-2 ${isUltimate ? 'text-white text-shadow-sm' : 'text-gray-300'}`}>
                           {ability.name}
                       </h3>
                       <p className="text-xs text-gray-400 font-mono leading-relaxed border-l-2 border-gray-700 pl-3">
                           {ability.description}
                       </p>
                   </div>
                   
                   <div className="mt-6 pt-3 border-t border-[#222] flex justify-between items-center relative z-10">
                       <span className="text-[9px] text-gray-600 uppercase font-mono tracking-widest">
                           MOD SLOT {index + 1}
                       </span>
                       <div className="flex items-center gap-1">
                           <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_#22c55e]"></div>
                           <span className="text-[9px] text-green-500 font-bold uppercase">Active</span>
                       </div>
                   </div>
               </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default AbilitiesSection;