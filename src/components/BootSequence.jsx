import React, { useState, useEffect } from 'react';

export default function BootSequence({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('INITIALIZING BOOT SEQUENCE...');

  useEffect(() => {
    const steps = [
      { p: 20, text: 'MOUNTING VIRTUAL DOM...' },
      { p: 45, text: 'LOADING GLASSMORPHIC UI...' },
      { p: 70, text: 'ESTABLISHING ACOUSTIC KERNEL...' },
      { p: 90, text: 'WAKING J.A.R.V.I.S. UPLINK...' },
      { p: 100, text: 'SYSTEM ONLINE.' }
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProgress(steps[currentStep].p);
        setStatus(steps[currentStep].text);
        currentStep++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 800);
      }
    }, 500); // Fast boot for a better user experience

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="h-screen w-screen bg-[#0f0f17] flex flex-col items-center justify-center font-mono select-none z-[9999] fixed inset-0">
      <div className="w-24 h-24 bg-indigo-500 rounded-[32px] flex items-center justify-center text-white font-bold text-4xl mb-8 shadow-[0_0_40px_rgba(99,102,241,0.6)] animate-pulse">
        OS
      </div>
      <div className="w-64 h-1.5 bg-white/10 rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-indigo-400 shadow-[0_0_10px_#818cf8] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="text-indigo-400 text-[10px] tracking-widest">{status}</div>
    </div>
  );
}
