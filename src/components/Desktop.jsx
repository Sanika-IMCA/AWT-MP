import React, { useState, useEffect } from 'react'
import Window from './Window'
import Terminal from './Terminal'
import Projects from './Projects'
import About from './About'
import Contact from './Contact'
import Skills from './Skills'
import MusicPlayer from './MusicPlayer'
import Settings from './Settings'
import NetworkChat from './NetworkChat'
import GameVault from './GameVault'
import BootSequence from './BootSequence'
import Inspector from './Inspector'
import Mirror from './Mirror'
import GhostCursor from './GhostCursor'
import AcousticKernel from './AcousticKernel'
import VoiceAssistant from './VoiceAssistant'
import Notes from './Notes'
import Todo from './Todo' // NEW IMPORT

export default function Desktop() {
  const [windows, setWindows] = useState([])
  const [topZ, setTopZ] = useState(100)
  const [startOpen, setStartOpen] = useState(false)
  const [selectedEntity, setSelectedEntity] = useState(null)
  const [isBooting, setIsBooting] = useState(true)
  const [username, setUsername] = useState(localStorage.getItem('os_username') || 'USER_STATION')

  useEffect(() => {
    const interval = setInterval(() => {
      const saved = localStorage.getItem('os_username')
      if (saved && saved !== username) setUsername(saved)
    }, 1000)
    return () => clearInterval(interval)
  }, [username])

  const openApp = (id) => {
    setStartOpen(false)
    const existing = windows.find(w => w.id === id)
    if (existing) { focusApp(id) } else {
      const newZ = topZ + 1
      setWindows(prev => [...prev, { id, isMinimized: false, isMaximized: false, zIndex: newZ }])
      setTopZ(newZ)
    }
  }

  const closeApp = (id) => setWindows(prev => prev.filter(w => w.id !== id))
  const toggleMinimize = (id) => setWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: true } : w))
  const toggleMaximize = (id) => setWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
  const focusApp = (id) => {
    const newZ = topZ + 1
    setWindows(prev => prev.map(w => w.id === id ? { ...w, zIndex: newZ, isMinimized: false } : w))
    setTopZ(newZ)
  }

  // ADDED TASKS TO THE DOCK
  const icons = [
    { id: 'about', label: 'About Me', icon: '👤' },
    { id: 'skills', label: 'Stats', icon: '📊' },
    { id: 'projects', label: 'Projects', icon: '📂' },
    { id: 'notes', label: 'Notes', icon: '📝' }, 
    { id: 'todo', label: 'Tasks', icon: '✅' }, // NEW ICON
    { id: 'terminal', label: 'Terminal', icon: '📟' },
    { id: 'network', label: 'Comms', icon: '💬' },
    { id: 'vault', label: 'Vault', icon: '🎮' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ]

  if (isBooting) return <BootSequence onComplete={() => setIsBooting(false)} />

  return (
    <div className="h-screen w-screen relative overflow-hidden font-sans bg-gradient-to-br from-[#13141c] via-[#1e1e2e] to-[#11111b] text-gray-200 select-none" onClick={() => setStartOpen(false)}>
      <GhostCursor />
      <AcousticKernel />
      <VoiceAssistant openApp={openApp} />

      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 bg-[#181825]/60 backdrop-blur-2xl border border-white/5 p-3 rounded-[32px] flex flex-col gap-4 shadow-2xl">
        <div className="w-12 h-12 bg-indigo-500 rounded-[16px] flex items-center justify-center text-white font-bold text-xl mb-2 shadow-[0_0_15px_rgba(99,102,241,0.4)] cursor-pointer">
          OS
        </div>
        <div className="w-8 h-[2px] bg-white/10 mx-auto rounded-full"></div>
        {icons.map(icon => (
          <div 
            key={icon.id}
            onClick={(e) => { e.stopPropagation(); openApp(icon.id); setSelectedEntity(icon); }}
            className="w-12 h-12 flex items-center justify-center rounded-[16px] cursor-pointer hover:bg-white/10 hover:rounded-[12px] transition-all duration-300 group relative bg-white/5"
          >
            <div className="text-2xl transition-transform group-hover:scale-110">{icon.icon}</div>
            <span className="absolute left-16 bg-black/80 px-3 py-1.5 rounded-lg text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none shadow-xl z-[100]">
              {icon.label}
            </span>
          </div>
        ))}
      </div>

      {windows.map(win => (
        <Window
          key={win.id} title={win.id} zIndex={win.zIndex}
          isMinimized={win.isMinimized} isMaximized={win.isMaximized}
          onClose={() => closeApp(win.id)} onMinimize={() => toggleMinimize(win.id)}
          onMaximize={() => toggleMaximize(win.id)} onFocus={() => focusApp(win.id)}
        >
          {win.id === 'terminal' && <Terminal openApp={openApp} />}
          {win.id === 'projects' && <Projects />}
          {win.id === 'about' && <About />}
          {win.id === 'skills' && <Skills />}
          {win.id === 'contact' && <Contact />}
          {win.id === 'settings' && <Settings />}
          {win.id === 'network' && <NetworkChat />}
          {win.id === 'vault' && <GameVault />}
          {win.id === 'notes' && <Notes />}
          {win.id === 'todo' && <Todo />} {/* ADDED TO-DO ROUTE */}
        </Window>
      ))}

      <MusicPlayer />
      
      <div className="fixed top-6 right-6 z-40 w-64 bg-[#1e1e2e]/60 backdrop-blur-xl border border-white/10 rounded-2xl hidden lg:block overflow-hidden shadow-2xl">
        <div className="bg-white/5 border-b border-white/10 px-4 py-2 font-bold text-xs uppercase tracking-widest text-indigo-300">Live Inspector</div>
        <div className="p-3"><Inspector selectedEntity={selectedEntity} /></div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] max-w-4xl h-14 bg-[#181825]/70 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center px-4 z-[1001] gap-4 shadow-2xl">
        <div className="flex gap-2 overflow-x-auto flex-1 items-center px-2">
          {windows.length === 0 && <span className="text-sm text-gray-500 italic">No active processes...</span>}
          {windows.map(w => (
            <button 
              key={w.id} 
              onClick={() => focusApp(w.id)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 capitalize whitespace-nowrap ${w.isMinimized ? 'opacity-50 border border-white/5' : w.zIndex === topZ ? 'bg-indigo-500/20 text-indigo-300 shadow-inner' : 'hover:bg-white/5 text-gray-400'}`}
            >
              {w.id}
            </button>
          ))}
        </div>
        <div className="w-[1px] h-6 bg-white/10 mx-2"></div>
        <div className="flex items-center gap-2 bg-black/30 px-3 py-1.5 rounded-xl border border-white/5">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#00ff00]"></div>
          <span className="text-xs text-gray-300 font-semibold tracking-wide truncate max-w-[100px]">{username}</span>
        </div>
      </div>
    </div>
  )
}
