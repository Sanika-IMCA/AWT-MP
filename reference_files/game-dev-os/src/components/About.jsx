import React from 'react'

export default function About() {
  return (
    <div className="text-sm space-y-4 font-mono">
      <div className="border-l-2 border-green-500 pl-2">
        <p className="text-xs text-green-700">// IDENTITY</p>
        <p>NAME: SANIKA</p>
        <p>ROLE: GAME DEVELOPER / FRONT-END ARCHITECT</p>
      </div>
      <div className="border-l-2 border-green-500 pl-2">
        <p className="text-xs text-green-700">// CORE_STACK</p>
        <p>ENGINE: Unity, Unreal Engine 5</p>
        <p>LANGUAGES: C#, C++, JavaScript (React)</p>
        <p>TOOLS: Blender, Git, Vite</p>
      </div>
      <p className="animate-pulse mt-4 text-xs">{"==> SYSTEM STABLE. READY FOR HIRE."}</p>
    </div>
  )
}
