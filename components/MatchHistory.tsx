import React from 'react';
import { PlayerProfile } from '../types';
import { Skull, Trophy, Activity, ChevronRight } from 'lucide-react';

interface MatchHistoryProps {
  matches: PlayerProfile['recentMatches'];
}

const MatchHistory: React.FC<MatchHistoryProps> = ({ matches }) => {
  return (
    <section className="py-8">
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-3xl font-display font-bold text-white uppercase italic flex items-center gap-3">
            <span className="w-3 h-8 bg-pubg-orange skew-x-[-15deg]"></span>
            <span className="text-glow">Mission Log</span>
        </h2>
        <button className="flex items-center gap-2 text-xs font-bold text-pubg-yellow hover:text-white transition-colors uppercase tracking-widest border border-pubg-yellow/30 px-4 py-2 clip-tech-button hover:bg-pubg-yellow/10">
            Full History <ChevronRight size={14} />
        </button>
      </div>

      <div className="flex flex-col gap-2">
        {matches.map((match, idx) => (
          <div 
            key={match.id}
            className="group relative bg-[#111] border border-[#222] hover:border-gray-600 hover:bg-[#161616] transition-all duration-200 overflow-hidden"
          >
            {/* Hover Accent Line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-800 group-hover:bg-pubg-yellow transition-colors"></div>

            <div className="flex flex-col md:flex-row items-center justify-between p-4 pl-6 gap-4">
                
                {/* Result Block */}
                <div className="flex items-center gap-5 w-full md:w-1/3">
                    <div className={`w-10 h-10 flex items-center justify-center font-display font-bold text-xl clip-tech-button shadow-lg ${match.result === 'W' ? 'bg-gradient-to-br from-green-900 to-green-700 text-white border border-green-500' : 'bg-gradient-to-br from-red-900 to-red-700 text-white border border-red-500'}`}>
                        {match.result}
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-100 uppercase tracking-wide text-lg">{match.opponent}</h4>
                            {match.mvp && (
                                <span className="bg-pubg-yellow text-black text-[9px] font-black px-1.5 py-0.5 rounded-sm uppercase flex items-center gap-1">
                                    <Trophy size={10} /> MVP
                                </span>
                            )}
                        </div>
                        <div className="text-[10px] text-gray-500 font-mono uppercase flex gap-3">
                            <span>{match.date}</span>
                            <span className="text-gray-700">|</span>
                            <span>Ranked Match</span>
                        </div>
                    </div>
                </div>

                {/* Score Stats */}
                <div className="flex-1 border-l border-r border-[#222] px-4 py-2 flex flex-col items-center justify-center bg-black/20">
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest mb-1">Match Score</span>
                    <span className="font-mono text-gray-300 text-sm tracking-tighter">{match.score}</span>
                </div>

                {/* Performance */}
                <div className="w-full md:w-1/3 flex items-center justify-end gap-4">
                   <div className="text-right">
                      <p className="text-[9px] text-pubg-orange uppercase font-bold tracking-widest mb-0.5">Contribution</p>
                      <p className="font-display text-white font-bold text-xl tracking-wide group-hover:text-glow transition-all">{match.playerPerformance}</p>
                   </div>
                   <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                       <Activity size={16} />
                   </div>
                </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MatchHistory;