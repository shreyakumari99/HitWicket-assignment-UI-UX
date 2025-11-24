import React, { useEffect, useState } from 'react';
import { PlayerProfile } from '../types';

interface StatsGridProps {
    stats: PlayerProfile['careerStats'];
}

const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
    return (
        <div className="relative">
            {/* Header */}
            <h3 className="text-3xl font-display font-bold text-white mb-6 uppercase italic flex items-center gap-3">
                <span className="w-3 h-8 bg-pubg-orange skew-x-[-15deg]"></span>
                <span className="text-glow">Career Statistics</span>
                <span className="flex-1 h-px bg-[#333]"></span>
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <StatCrate label="Total Kills (Runs)" value={stats.runs} sub="Top 5%" index="01" />
                <StatCrate label="Fire Rate (SR)" value={stats.strikeRate} sub="Rapid" highlight index="02" />
                <StatCrate label="K/D Ratio (Avg)" value={stats.average} sub="Consistent" index="03" />
                <StatCrate label="Confirmed Kills (Wkts)" value={stats.wickets} sub="Sniper" index="04" />
            </div>
        </div>
    );
};

const StatCrate = ({ label, value, sub, highlight = false, index }: { label: string, value: string | number, sub: string, highlight?: boolean, index: string }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = typeof value === 'number' ? value : parseFloat(value as string);
        if (isNaN(end)) return;

        const duration = 2000;
        const incrementTime = 30;
        const step = end / (duration / incrementTime);

        const timer = setInterval(() => {
            start += step;
            if (start >= end) {
                setDisplayValue(end);
                clearInterval(timer);
            } else {
                setDisplayValue(start);
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [value]);

    const formattedValue = typeof value === 'number' 
        ? Math.floor(displayValue) 
        : displayValue.toFixed(1);

    return (
        <div className={`relative p-6 bg-[#0c0c0c] border border-white/5 group hover:border-pubg-yellow/50 transition-colors duration-300 overflow-hidden min-h-[160px] flex flex-col justify-between hover:shadow-[0_0_20px_rgba(255,180,0,0.1)]`}>
            
            {/* Tech Background Mesh */}
            <div className="absolute inset-0 bg-tech-mesh opacity-20 group-hover:opacity-40 transition-opacity"></div>
            
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-gray-600 group-hover:border-pubg-yellow transition-colors"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-gray-600 group-hover:border-pubg-yellow transition-colors"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-gray-600 group-hover:border-pubg-yellow transition-colors"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-gray-600 group-hover:border-pubg-yellow transition-colors"></div>

            {/* Content */}
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-2">
                    <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{label}</p>
                    <span className="text-[9px] text-gray-700 font-mono">//{index}</span>
                </div>

                <p className={`text-4xl lg:text-5xl font-display font-bold ${highlight ? 'text-pubg-yellow text-glow' : 'text-white'} tracking-tighter italic`}>
                    {formattedValue}
                </p>
            </div>
            
            <div className="relative z-10 mt-4">
                <div className="w-full h-1 bg-gray-800 overflow-hidden">
                     <div 
                        className={`h-full ${highlight ? 'bg-pubg-yellow' : 'bg-gray-500'} w-0 shadow-[0_0_10px_currentColor] transition-all duration-1000 ease-out`}
                        style={{ width: '66%' }} // Mock progress
                     ></div>
                </div>
                <p className="mt-2 text-[10px] text-gray-400 font-bold uppercase flex items-center gap-1">
                    <span className={`w-1 h-1 rounded-full ${highlight ? 'bg-pubg-yellow' : 'bg-gray-500'} animate-pulse`}></span>
                    {sub}
                </p>
            </div>
            
            {/* Large Faded Stencil Number BG */}
            <span className="absolute -right-4 -bottom-6 text-7xl font-black text-white/5 font-display select-none pointer-events-none italic group-hover:text-pubg-yellow/5 transition-colors">
                 {index}
            </span>
        </div>
    );
}

export default StatsGrid;