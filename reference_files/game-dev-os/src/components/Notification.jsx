import React, { useEffect, useState } from 'react'

export default function Notification({ message, duration = 3000, onClose }) {
  return (
    <div className="fixed top-4 right-4 z-[100] bg-black border-2 border-green-500 p-3 shadow-[0_0_15px_#00ff00] animate-bounce">
      <div className="text-[10px] text-green-800 font-bold mb-1">SYSTEM_ALERT</div>
      <div className="text-xs text-green-400 font-mono tracking-widest">{message}</div>
    </div>
  )
}
