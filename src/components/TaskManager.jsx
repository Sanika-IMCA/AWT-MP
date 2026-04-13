import React, { useState, useEffect } from 'react'

export default function TaskManager() {
  const [cpu, setCpu] = useState(14)
  const [mem, setMem] = useState(44)

  // Simulate fluctuating system resources
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(Math.floor(Math.random() * 20) + 10) // Fluctuate between 10-30%
      setMem(Math.floor(Math.random() * 5) + 40)  // Fluctuate between 40-45%
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const processes = [
    { name: 'kernel.sys', pid: '001', mem: '124 MB', status: 'RUNNING' },
    { name: 'desktop_wm', pid: '042', mem: '86 MB', status: 'RUNNING' },
    { name: 'audio_daemon', pid: '089', mem: '12 MB', status: 'BACKGROUND' },
    { name: 'taskmgr.exe', pid: '114', mem: '34 MB', status: 'ACTIVE' },
  ]

  return (
    <div className="text-xs font-mono text-green-400 space-y-4 p-2 w-[400px]">
      {/* Power Stats */}
      <div className="flex gap-4">
        <div className="flex-1 border border-green-900 p-2 bg-black/50">
          <div className="mb-1 flex justify-between"><span>CPU_USAGE</span> <span>{cpu}%</span></div>
          <div className="h-2 w-full bg-green-900 overflow-hidden">
            <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${cpu}%` }} />
          </div>
        </div>
        <div className="flex-1 border border-green-900 p-2 bg-black/50">
          <div className="mb-1 flex justify-between"><span>MEM_USAGE</span> <span>{mem}%</span></div>
          <div className="h-2 w-full bg-green-900 overflow-hidden">
            <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${mem}%` }} />
          </div>
        </div>
      </div>

      {/* Process List */}
      <div className="border border-green-900 bg-black/50">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-green-500 text-green-700 bg-green-900/20">
              <th className="py-1 px-2">PROCESS</th>
              <th className="py-1 px-2">PID</th>
              <th className="py-1 px-2">MEM</th>
              <th className="py-1 px-2">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {processes.map(p => (
              <tr key={p.pid} className="border-b border-green-900/50 hover:bg-green-900/50 cursor-crosshair transition-colors">
                <td className="py-1 px-2 text-white">{p.name}</td>
                <td className="py-1 px-2 text-green-600">{p.pid}</td>
                <td className="py-1 px-2">{p.mem}</td>
                <td className="py-1 px-2">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[9px] text-green-700 text-center uppercase tracking-widest animate-pulse">{">>> SYSTEM_MONITOR_ACTIVE <<<"}</p>
    </div>
  )
}
