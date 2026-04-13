import React from 'react'

const SKILLS = [
  { name: "UNITY / C#", level: 90 },
  { name: "UNREAL / C++", level: 75 },
  { name: "SHADERS / HLSL", level: 60 },
  { name: "REACT / VITE", level: 85 }
]

export default function Skills() {
  return (
    <div className="space-y-4 p-2">
      <p className="text-[10px] text-green-700 font-bold tracking-widest uppercase">// ATTRIBUTE_MATRIX</p>
      {SKILLS.map((s, i) => (
        <div key={i} className="space-y-1">
          <div className="flex justify-between text-[10px]">
            <span>{s.name}</span>
            <span>{s.level}%</span>
          </div>
          <div className="h-2 w-full bg-green-900/30 border border-green-900 relative">
            <div 
              className="h-full bg-green-500 shadow-[0_0_10px_#00ff00]" 
              style={{ width: `${s.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
