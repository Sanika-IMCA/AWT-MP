import React, { useState } from 'react';

export default function Settings() {
  const [toggles, setToggles] = useState({
    animations: true,
    soundEffects: true,
    voiceUplink: false,
    blurEffects: true
  });

  const handleToggle = (key) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const settingOptions = [
    { id: 'animations', label: 'Window Animations', desc: 'Enable fluid motion and scaling' },
    { id: 'blurEffects', label: 'Backdrop Blur', desc: 'High-quality glassmorphism (requires GPU)' },
    { id: 'soundEffects', label: 'Acoustic Kernel', desc: 'UI interaction sounds and boot chimes' },
    { id: 'voiceUplink', label: 'Voice Assistant', desc: 'J.A.R.V.I.S. background listening protocol' }
  ];

  return (
    <div className="h-full w-full p-6 bg-transparent text-gray-200">
      <div className="bg-[#181825]/60 backdrop-blur-xl border border-white/10 rounded-[24px] overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/10 bg-white/5">
          <h2 className="text-lg font-bold text-white">System Preferences</h2>
          <p className="text-xs text-gray-400">Manage OS environment variables</p>
        </div>
        
        <div className="p-2">
          {settingOptions.map((option, i) => (
            <div key={option.id} className={`flex items-center justify-between p-4 rounded-xl transition-colors hover:bg-white/5 ${i !== settingOptions.length - 1 ? 'border-b border-white/5' : ''}`}>
              <div>
                <div className="text-sm font-semibold text-gray-200">{option.label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{option.desc}</div>
              </div>
              
              {/* Modern iOS-style Toggle Switch */}
              <button 
                onClick={() => handleToggle(option.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${toggles[option.id] ? 'bg-indigo-500' : 'bg-black/50 border border-white/10'}`}
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ease-in-out shadow-sm ${toggles[option.id] ? 'translate-x-6' : 'translate-x-1'}`}
                />
              </button>
            </div>
          ))}
        </div>

        <div className="p-6 bg-black/20 border-t border-white/10 flex justify-between items-center">
          <div>
            <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest">OS Build</div>
            <div className="text-[10px] text-gray-500 font-mono mt-1">v2.4.0-glass_rc1</div>
          </div>
          <button className="px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-400 border border-red-500/30 rounded-xl text-xs font-bold transition-all">
            Factory Reset
          </button>
        </div>
      </div>
    </div>
  );
}
