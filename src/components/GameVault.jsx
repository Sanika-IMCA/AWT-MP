import React from 'react'

export default function GameVault() {
  return (
    <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-6 bg-black">
      <div className="text-6xl animate-pulse drop-shadow-[0_0_15px_rgba(255,0,0,0.8)]">
        ⚠️
      </div>
      
      <div className="space-y-2 border border-red-900 bg-red-950/30 p-6">
        <h2 className="text-2xl font-bold text-red-500 uppercase tracking-widest">Access Restricted</h2>
        <p className="text-red-400 text-sm max-w-sm mx-auto">
          The [CYBER_PONG_MULTIPLAYER] module is currently in Closed Beta.
        </p>
        <div className="text-xs text-red-500/70 mt-4">
          Awaiting Patch v1.2.0 deployment...
        </div>
      </div>

      <div className="flex gap-2">
         {/* Fake decoration locks */}
         <span className="border border-red-900 px-3 py-1 text-red-700 text-xs">ENCRYPTED</span>
         <span className="border border-red-900 px-3 py-1 text-red-700 text-xs">OFFLINE</span>
      </div>
    </div>
  )
}
