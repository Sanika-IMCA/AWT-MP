import React, { useState, useRef } from 'react';
import Draggable from 'react-draggable';

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <Draggable>
      <div className="fixed bottom-24 right-6 w-64 bg-[#181825]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl z-50 flex items-center gap-4 cursor-move">
        {/* Live Lofi Stream URL */}
        <audio ref={audioRef} src="https://stream.zeno.fm/f3wvbbqmdg8uv" preload="none" />
        
        <button 
          onClick={togglePlay}
          className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] hover:scale-105 transition-transform cursor-pointer"
        >
          {isPlaying ? '⏸' : '▶️'}
        </button>
        
        <div className="flex-1">
          <div className="text-xs font-bold text-white">Lofi Coding Beats</div>
          <div className="text-[10px] text-indigo-300 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
            Live Radio
          </div>
        </div>

        {isPlaying && (
          <div className="flex gap-1 h-4 items-end">
            <div className="w-1 bg-indigo-400 h-full animate-[bounce_1s_infinite]"></div>
            <div className="w-1 bg-indigo-400 h-2/3 animate-[bounce_1s_infinite_0.1s]"></div>
            <div className="w-1 bg-indigo-400 h-4/5 animate-[bounce_1s_infinite_0.2s]"></div>
          </div>
        )}
      </div>
    </Draggable>
  );
}
