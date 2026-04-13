import React, { useState, useEffect } from 'react';
import * as Ably from 'ably';

export default function PowerMeter() {
  const [power, setPower] = useState(0);

  useEffect(() => {
    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const channel = ably.channels.get('power-grid');

    channel.subscribe('surge', () => {
      setPower(prev => Math.min(prev + 1, 100));
    });

    // Decay power over time
    const interval = setInterval(() => setPower(prev => Math.max(prev - 0.5, 0)), 1000);

    const handleMove = () => {
      if (Math.random() > 0.9) channel.publish('surge', {});
    };

    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      clearInterval(interval);
      ably.close();
    };
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 border-l border-green-900">
      <span className="text-[9px] opacity-50 uppercase">Hive_Power:</span>
      <div className="w-20 h-2 bg-gray-900 border border-green-900 overflow-hidden relative">
        <div 
          className="h-full bg-green-400 transition-all duration-300 shadow-[0_0_10px_#4ade80]" 
          style={{ width: `${power}%` }} 
        />
      </div>
      <span className={`${power > 80 ? 'animate-ping' : ''} text-[9px] text-green-400`}>
        {power >= 100 ? 'OVERCLOCKED' : `${Math.floor(power)}%`}
      </span>
    </div>
  );
}
