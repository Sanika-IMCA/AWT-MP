import React, { useState, useEffect } from 'react'

export default function BootSequence({ onComplete }) {
  const [lines, setLines] = useState([])

  const bootText = [
    "SANIKA BIOS (C) 2026 Megatrends, Inc.",
    "BIOS Date 04/09/26 14:21:47 Ver 1.00",
    "CPU: Quantum Neural Processor @ 4.2 GHz",
    "Speed: 4200 MHz",
    "",
    "Press DEL to run Setup",
    "Press F8 for BBS POPUP",
    "",
    "Initializing USB Controllers .. Done.",
    "System RAM: 32768MB OK",
    "Auto-Detecting Primary Master.. SSD NVMe 2TB",
    "Auto-Detecting Primary Slave... Not Detected",
    "",
    "Loading Sanika_OS Kernel.................. OK",
    "Mounting Virtual File System.............. OK",
    "Initializing Graphics Drivers............. OK",
    "Fetching React DOM........................ OK",
    "Bypassing Security Mainframe.............. SUCCESS",
    "",
    "Starting Desktop Environment.............."
  ]

  useEffect(() => {
    let currentLine = 0
    const interval = setInterval(() => {
      if (currentLine < bootText.length) {
        setLines(prev => [...prev, bootText[currentLine]])
        currentLine++
      } else {
        clearInterval(interval)
        // Wait 1 second after the last line prints, then trigger the OS to load
        setTimeout(onComplete, 1000) 
      }
    }, 150) // Adjust this number to make the boot text print faster or slower

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="h-screen w-screen bg-black text-gray-300 font-mono text-sm p-6 flex flex-col items-start overflow-hidden">
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap">{line || " "}</div>
      ))}
      <div className="animate-pulse mt-2 font-bold text-lg">_</div>
    </div>
  )
}
