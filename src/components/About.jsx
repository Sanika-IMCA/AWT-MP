import React from 'react';

export default function About() {
  return (
    <div className="h-full w-full p-8 flex items-center justify-center bg-transparent">
      {/* Glass Card */}
      <div className="max-w-md w-full bg-[#181825]/60 backdrop-blur-2xl border border-white/10 rounded-[24px] p-8 shadow-2xl relative overflow-hidden group">
        
        {/* Ambient Glow Effects */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 transition-all duration-500 group-hover:bg-indigo-500/30"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 transition-all duration-500 group-hover:bg-purple-500/30"></div>
        
        <div className="relative z-10">
          {/* Header Section */}
          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 p-[2px] shadow-lg">
              <div className="w-full h-full bg-[#1e1e2e] rounded-full flex items-center justify-center text-2xl">
                🚀
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-wide">Sanika</h2>
              <p className="text-sm text-indigo-300 font-semibold mt-1">Software Engineer & UX Architect</p>
            </div>
          </div>
          
          {/* Body Section */}
          <div className="space-y-4 text-sm text-gray-300 leading-relaxed">
            <p>
              Welcome to my interactive portfolio environment. I specialize in building highly engaging, 
              performant web applications using modern frameworks and cutting-edge browser APIs.
            </p>
            <p className="p-3 bg-white/5 rounded-xl border border-white/5 italic">
              "This OS isn't just a design mockup—it's a live demonstration of component architecture, 
              state management, and hardware-level web integrations."
            </p>
          </div>
          
          {/* Action Buttons */}
          <div className="mt-8 flex gap-3">
            <button className="flex-1 bg-indigo-500 hover:bg-indigo-400 text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]">
              View GitHub
            </button>
            <button className="flex-1 bg-white/5 hover:bg-white/10 text-white border border-white/10 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200">
              Download CV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
