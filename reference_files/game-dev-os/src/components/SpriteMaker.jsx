import React, { useState } from 'react'

export default function SpriteMaker() {
  const GRID_SIZE = 16
  const [grid, setGrid] = useState(Array(GRID_SIZE * GRID_SIZE).fill('transparent'))
  const [color, setColor] = useState('#ffffff')
  const [isDrawing, setIsDrawing] = useState(false)

  // A retro color palette
  const colors = [
    '#ffffff', '#c0c0c0', '#808080', '#000000', 
    '#ff0000', '#800000', '#ffff00', '#808000', 
    '#00ff00', '#008000', '#00ffff', '#008080', 
    '#0000ff', '#000080', '#ff00ff', '#800080',
    'transparent' // Eraser
  ]

  const paint = (index) => {
    const newGrid = [...grid]
    newGrid[index] = color
    setGrid(newGrid)
  }

  const handleMouseDown = (index) => {
    setIsDrawing(true)
    paint(index)
  }

  const handleMouseEnter = (index) => {
    if (isDrawing) paint(index)
  }

  const handleMouseUp = () => setIsDrawing(false)

  return (
    <div 
      className="h-full flex flex-col items-center p-4 bg-[#0a0a0a] text-green-500 font-mono select-none overflow-y-auto"
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div className="border-b border-green-500 w-full text-center pb-2 mb-4 tracking-widest uppercase text-sm">
        Sprite_Studio_v1.0
      </div>

      <div className="flex flex-col md:flex-row gap-6 items-center md:items-start">
        {/* Color Palette */}
        <div className="grid grid-cols-8 md:grid-cols-2 gap-1 bg-black p-2 border border-gray-800">
          {colors.map(c => (
            <div
              key={c}
              onClick={() => setColor(c)}
              className={`w-6 h-6 cursor-pointer border-2 transition-transform hover:scale-110 ${
                color === c ? 'border-white z-10 scale-110' : 'border-gray-700'
              } ${c === 'transparent' ? 'bg-gray-900 flex items-center justify-center text-[8px]' : ''}`}
              style={{ backgroundColor: c !== 'transparent' ? c : undefined }}
              title={c === 'transparent' ? 'Eraser' : c}
            >
              {c === 'transparent' && 'ER'}
            </div>
          ))}
        </div>

        {/* The Canvas Grid */}
        <div 
          className="grid bg-gray-900 border-2 border-gray-700 cursor-crosshair shadow-[0_0_15px_rgba(0,0,0,0.8)]"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
          onDragStart={(e) => e.preventDefault()}
        >
          {grid.map((c, i) => (
            <div
              key={i}
              onMouseDown={() => handleMouseDown(i)}
              onMouseEnter={() => handleMouseEnter(i)}
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 border-[0.5px] border-gray-800/50 hover:border-white transition-colors duration-75"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div className="mt-6 flex gap-4">
        <button 
          onClick={() => setGrid(Array(GRID_SIZE * GRID_SIZE).fill('transparent'))}
          className="border border-red-900 text-red-500 px-4 py-1 hover:bg-red-900 hover:text-white transition-all text-xs uppercase"
        >
          Clear Canvas
        </button>
      </div>
    </div>
  )
}
