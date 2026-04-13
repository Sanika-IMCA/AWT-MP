import React, { useState, useRef, useEffect } from 'react'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const audioRef = useRef(null)

  // NOTE: You will need to put actual audio files in your Vite "public" folder
  // Example: public/music/track1.mp3
  const tracks = [
    { title: "01_CYBER_CITY_BGM.mp3", src: "/music/track1.mp3" },
    { title: "02_BOSS_FIGHT_PHASE1.wav", src: "/music/track2.mp3" },
    { title: "03_MAIN_MENU_THEME.ogg", src: "/music/track3.mp3" }
  ]

  // Handle actual audio playback whenever state changes
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        // We use catch() because browsers sometimes block autoplay
        audioRef.current.play().catch(err => console.log("Audio play blocked by browser:", err))
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  const togglePlay = () => setIsPlaying(!isPlaying)
  
  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length)
    setIsPlaying(true) // Auto-play when skipping
  }
  
  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length)
    setIsPlaying(true)
  }

  return (
    <div className="fixed bottom-14 right-6 z-50 bg-black/90 border border-green-500 p-2 w-64 flex flex-col gap-2 shadow-[0_0_15px_rgba(0,255,0,0.2)] font-mono backdrop-blur-sm transition-all hover:border-white">
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src={tracks[currentTrack].src} 
        onEnded={nextTrack} // Auto-play next song when current one finishes
      />

      {/* Header */}
      <div className="text-[10px] text-green-700 font-bold uppercase tracking-widest border-b border-green-900 pb-1 flex justify-between items-center">
        <span>AUDIO_SYS</span>
        <span className={isPlaying ? "animate-pulse text-green-400" : "text-gray-600"}>
          {isPlaying ? "▶ PLAYING" : "⏸ PAUSED"}
        </span>
      </div>
      
      {/* Track Display */}
      <div className="text-xs text-green-400 truncate text-center bg-green-900/20 py-1 border border-green-900/50">
        {tracks[currentTrack].title}
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-6 text-green-500 items-center mt-1">
        <button onClick={prevTrack} className="hover:text-white transition-colors text-sm font-bold">
          {"<<"}
        </button>
        <button 
          onClick={togglePlay} 
          className="hover:text-white transition-colors border border-green-500 px-4 py-0.5 hover:bg-green-900/50 font-bold"
        >
          {isPlaying ? "||" : ">"}
        </button>
        <button onClick={nextTrack} className="hover:text-white transition-colors text-sm font-bold">
          {">>"}
        </button>
      </div>
    </div>
  )
}
