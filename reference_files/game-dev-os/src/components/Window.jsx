import React from 'react'
import Draggable from 'react-draggable'

export default function Window({ title, children, onClose, onMinimize, onMaximize, onFocus, isMinimized, isMaximized, zIndex }) {
  if (isMinimized) return null;

  return (
    <Draggable 
      handle=".window-header" 
      onStart={onFocus} 
      disabled={isMaximized}
    >
      <div 
        style={{ 
          zIndex,
          position: 'fixed',
          top: isMaximized ? 0 : '15%',
          left: isMaximized ? 0 : '25%',
          width: isMaximized ? '100vw' : '500px',
          height: isMaximized ? 'calc(100vh - 40px)' : '400px',
          display: 'flex',
          flexDirection: 'column'
        }} 
        className="bg-black border-2 border-green-500 shadow-[0_0_40px_rgba(0,0,0,1)]"
        onClick={(e) => {
          e.stopPropagation();
          onFocus();
        }}
      >
        <div className="window-header bg-green-500/10 p-2 flex justify-between items-center cursor-move border-b border-green-500/30 select-none">
          <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{title}</span>
          <div className="flex gap-4">
            <button 
              onClick={(e) => { e.stopPropagation(); onMinimize(); }} 
              className="text-green-500 hover:text-white px-1 text-lg leading-none"
            >
              _
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onMaximize(); }} 
              className="text-green-500 hover:text-white px-1 text-sm"
            >
              □
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onClose(); }} 
              className="text-red-500 hover:bg-red-500 hover:text-white px-2 font-bold transition-colors"
            >
              ×
            </button>
          </div>
        </div>
        <div className="flex-1 overflow-auto p-4 custom-scrollbar bg-black/50">
          {children}
        </div>
      </div>
    </Draggable>
  )
}
