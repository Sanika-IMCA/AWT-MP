import React, { useState, useEffect } from 'react'
import Draggable from 'react-draggable'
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

export default function Desktop() {
  const [windows, setWindows] = useState([])
  const [topZ, setTopZ] = useState(100)
  const [theme, setTheme] = useState({ id: 'matrix', class: 'bg-black text-green-500', border: 'border-green-500' })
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

  const icons = [
    { id: 'about', label: 'USER.bio', icon: '👤' },
    { id: 'skills', label: 'STATS.sys', icon: '📊' },
    { id: 'projects', label: 'WORK.bin', icon: '📂' },
    { id: 'terminal', label: 'CMD.sys', icon: '📟' },
    { id: 'network', label: 'NET.chat', icon: '🌐' },
    { id: 'mirror', label: 'MIRROR.sys', icon: '🪞' },
    { id: 'vault', label: 'GAME.exe', icon: '🎮' },
    { id: 'settings', label: 'ENV.cfg', icon: '⚙️' },
    { id: 'contact', label: 'MAIL.lnk', icon: '✉️' }
  ]

  if (isBooting) return <BootSequence onComplete={() => setIsBooting(false)} />

  return (
    <div className={`h-screen w-screen p-6 relative overflow-hidden font-mono ${theme.class}`} onClick={() => setStartOpen(false)}>
      <GhostCursor />
      <AcousticKernel />
      
      {/* VOICE ASSISTANT INJECTED HERE */}
      <VoiceAssistant openApp={openApp} />

      <div className="relative z-10 grid grid-flow-col grid-rows-6 gap-4 w-min">
        {icons.map(icon => (
          <Draggable key={icon.id} bounds="parent">
            <div 
              onDoubleClick={() => openApp(icon.id)}
              onClick={(e) => { e.stopPropagation(); setSelectedEntity(icon); }}
              className="flex flex-col items-center cursor-pointer group w-20 p-2 rounded hover:bg-white/10"
            >
              <div className="text-3xl mb-1">{icon.icon}</div>
              <span className="text-[9px] uppercase text-center font-bold tracking-tighter">{icon.label}</span>
            </div>
          </Draggable>
        ))}
      </div>

      {windows.map(win => (
        <Window
          key={win.id} title={win.id.toUpperCase() + ".exe"} zIndex={win.zIndex}
          isMinimized={win.isMinimized} isMaximized={win.isMaximized}
          onClose={() => closeApp(win.id)} onMinimize={() => toggleMinimize(win.id)}
          onMaximize={() => toggleMaximize(win.id)} onFocus={() => focusApp(win.id)}
        >
          {win.id === 'terminal' && <Terminal openApp={openApp} />}
          {win.id === 'projects' && <Projects />}
          {win.id === 'about' && <About />}
          {win.id === 'skills' && <Skills />}
          {win.id === 'contact' && <Contact />}
          {win.id === 'settings' && <Settings currentTheme={theme} setTheme={setTheme} />}
          {win.id === 'network' && <NetworkChat />}
          {win.id === 'vault' && <GameVault />}
          {win.id === 'mirror' && <Mirror />}
        </Window>
      ))}

      <MusicPlayer />
      
      <div className="fixed top-6 right-6 z-40 w-64 border border-green-900 bg-black/80 hidden lg:block">
        <div className="bg-green-500 text-black px-2 py-1 font-bold text-xs uppercase tracking-widest">Live_Inspector</div>
        <Inspector selectedEntity={selectedEntity} />
      </div>

      {startOpen && (
        <div className="absolute bottom-12 left-2 w-64 bg-black border-2 border-green-500 z-[2000]" onClick={e => e.stopPropagation()}>
          <div className="bg-green-500 text-black p-2 font-bold text-sm underline">SYSTEM_MENU</div>
          <div className="p-2">
            {icons.map(icon => (
              <div key={icon.id} onClick={() => openApp(icon.id)} className="flex items-center gap-3 p-2 hover:bg-green-500 hover:text-black cursor-pointer text-xs uppercase text-green-500">
                <span>{icon.icon}</span> {icon.label}
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 w-full h-10 bg-black border-t border-green-900 flex items-center px-4 z-[1001] gap-4">
        <button 
          onClick={(e) => { e.stopPropagation(); setStartOpen(!startOpen); }}
          className={`px-4 py-1 border border-green-500 text-xs font-bold transition-all ${startOpen ? 'bg-green-500 text-black shadow-[0_0_10px_#00ff00]' : 'text-green-500 hover:bg-green-500/20'}`}
        >
          START
        </button>
        <div className="flex gap-2 overflow-x-auto flex-1">
          {windows.map(w => (
            <button key={w.id} onClick={() => focusApp(w.id)} className={`px-3 py-1 border text-[9px] uppercase transition-colors whitespace-nowrap ${w.isMinimized ? 'opacity-40 border-dashed' : w.zIndex === topZ ? 'bg-green-500/20 border-green-500 text-white shadow-inner' : 'border-green-900 text-green-700'}`}>
              {w.id}
            </button>
          ))}
        </div>
        <div className="text-[9px] text-green-900 uppercase font-bold tracking-widest border-l border-green-900 pl-4">
          SYS_ID: <span className="text-green-500">{username}</span>
        </div>
      </div>
    </div>
  )
}
