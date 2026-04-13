import React from 'react'

export default function Inspector({ selectedEntity }) {
  if (!selectedEntity) {
    return (
      <div className="p-4 text-green-900 italic text-[10px]">
        {">>"} SELECT_DESKTOP_ENTITY_FOR_ANALYSIS
      </div>
    )
  }

  return (
    <div className="space-y-4 p-2 font-mono text-xs text-green-400">
      <div className="border-b border-green-900 pb-2">
        <p className="text-[10px] text-green-700 font-bold tracking-widest uppercase">// ENTITY_DATA</p>
        <p>ID: <span className="text-white">{selectedEntity.id}</span></p>
        <p>LABEL: <span className="text-white">{selectedEntity.label}</span></p>
        <p>ICON: {selectedEntity.icon}</p>
      </div>

      <div className="border-l-2 border-green-500 pl-2">
        <p className="text-[10px] text-green-700 font-bold tracking-widest uppercase">// TRANSFORM</p>
        <p>POSITION: (X: {selectedEntity.x}, Y: {selectedEntity.y})</p>
        <p>Z_INDEX: <span className="text-yellow-400">10</span></p>
      </div>
       <div className="text-[9px] text-green-900 animate-pulse mt-4 text-center">
            {">>>"} MONITORING_ACTIVE
        </div>
    </div>
  )
}
