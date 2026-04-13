import React from 'react'
import Draggable from 'react-draggable'

export default function Window({ title, children, onClose, onMinimize, onMaximize, isMinimized, isMaximized, zIndex, onFocus }) {
  if (isMinimized) return null

  const windowStyle = isMaximized 
    ? { width: '100vw', height: '100vh', top: 0, left: 0, transform: 'none' }
    : { width: '650px', height: '450px' }

  return (
    <Draggable handle=".window-header" onMouseDown={onFocus} disabled={isMaximized}>
      <div 
        style={{ ...windowStyle, zIndex }} 
        className={`absolute rounded-2xl overflow-hidden flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-all duration-200
          bg-[#1e1e2e]/70 backdrop-blur-xl border border-white/10 text-gray-200 font-sans`}
      >
        {/* macOS Style Traffic Light Header */}
        <div className="window-header flex justify-between items-center px-4 py-3 bg-white/5 border-b border-white/10 cursor-move">
          <div className="flex gap-2 w-16">
            <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 shadow-sm"></button>
            <button onClick={onMinimize} className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-400 shadow-sm"></button>
            <button onClick={onMaximize} className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-400 shadow-sm"></button>
          </div>
          <span className="text-xs font-semibold tracking-wide text-gray-300 select-none flex-1 text-center">{title}</span>
          <div className="w-16"></div> {/* Spacer for centering */}
        </div>
        
        {/* Window Content */}
        <div className="flex-1 overflow-hidden p-0 bg-transparent">
          {children}
        </div>
      </div>
    </Draggable>
  )
}
