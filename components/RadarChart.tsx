import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { RADAR_DATA } from '../constants';

const StatsRadar = () => {
  return (
    <div className="w-full aspect-square relative bg-black rounded-full border border-gray-800 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      
      {/* Background Reticle UI */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="w-[85%] h-[85%] border border-dashed border-gray-600 rounded-full"></div>
          <div className="w-[60%] h-[60%] border border-gray-700 rounded-full"></div>
          <div className="w-[30%] h-[30%] border border-gray-700 rounded-full"></div>
          {/* Crosshairs */}
          <div className="absolute w-full h-[1px] bg-gray-800"></div>
          <div className="absolute h-full w-[1px] bg-gray-800"></div>
      </div>

      {/* Rotating Radar Scanner */}
      <div className="absolute inset-0 rounded-full radar-scanner pointer-events-none opacity-50 z-0"></div>

      {/* The Chart */}
      <div className="relative z-10 w-full h-full p-4">
        <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={RADAR_DATA}>
            <PolarGrid stroke="#333" strokeDasharray="4 4" />
            <PolarAngleAxis 
                dataKey="subject" 
                tick={{ fill: '#888', fontSize: 11, fontFamily: 'Share Tech Mono', fontWeight: 'bold', textTransform: 'uppercase' }} 
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
                name="Hardik"
                dataKey="A"
                stroke="#ffb400"
                strokeWidth={2}
                fill="#ffb400"
                fillOpacity={0.3}
            />
            </RadarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Center Target Dot */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full box-content border-2 border-black shadow-[0_0_10px_red] z-20"></div>
      
      {/* Tech Values in corners */}
      <div className="absolute bottom-4 right-4 text-[8px] font-mono text-pubg-yellow animate-pulse">Scanning...</div>
    </div>
  );
};

export default StatsRadar;