import React, { useState, useEffect } from 'react'

export default function UpdateCenter() {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('IDLE') // IDLE, DOWNLOADING, FAILED

  const startUpdate = () => {
    setStatus('DOWNLOADING')
    setProgress(0)
  }

  useEffect(() => {
    if (status === 'DOWNLOADING') {
      const interval = setInterval(() => {
        setProgress(p => {
          // Stop at 99% for maximum emotional damage
          if (p >= 99) {
            clearInterval(interval)
            setStatus('FAILED')
            return 99
          }
          return p + Math.floor(Math.random() * 15)
        })
      }, 300)
      return () => clearInterval(interval)
    }
  }, [status])

  return (
    <div className="h-full flex flex-col p-6 font-mono bg-black text-green-500">
      <h2 className="text-xl border-b border-green-500 pb-2 mb-6 uppercase tracking-widest">System_Updater_v1.1</h2>

      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full gap-6">
        <div className="text-sm">
          {status === 'IDLE' && "> READY TO FETCH NEW KERNEL PATCHES."}
          {status === 'DOWNLOADING' && "> DOWNLOADING 'MULTIPLAYER_SNAKE.MODULE'..."}
          {status === 'FAILED' && <span className="text-red-500 animate-pulse">&gt; FATAL ERROR: CONNECTION TO MAIN KERNEL LOST.</span>}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-8 border border-green-500 p-1 relative">
          <div
            className={`h-full transition-all duration-300 ${status === 'FAILED' ? 'bg-red-900' : 'bg-green-500'}`}
            style={{ width: `${progress > 100 ? 100 : progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center font-bold text-white drop-shadow-md mix-blend-difference">
            {progress > 100 ? 100 : progress}%
          </div>
        </div>

        <button
          onClick={startUpdate}
          disabled={status === 'DOWNLOADING'}
          className={`border p-2 font-bold transition-colors ${status === 'DOWNLOADING'
              ? 'border-gray-700 text-gray-700 cursor-not-allowed'
              : 'border-green-500 hover:bg-green-900/50 hover:text-white'
            }`}
        >
          {status === 'FAILED' ? 'RETRY CONNECTION' : 'CHECK FOR UPDATES'}
        </button>
      </div>
    </div>
  )
}
