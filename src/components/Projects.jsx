import React, { useState } from 'react';

export default function Projects() {
  const [activeFile, setActiveFile] = useState('main.py');

  const files = {
    'main.py': `def build_portfolio():
    """
    Initializes the Next-Gen Glassmorphic OS.
    """
    user = "Developer"
    skills = ['React', 'Tailwind', 'Web Audio API']
    
    print(f"Welcome, {user}. Booting sequence initiated...")
    
    for skill in skills:
        load_module(skill)
        
    return "Portfolio Online"

if __name__ == "__main__":
    build_portfolio()`,
    
    'projects.json': `{
  "projects": [
    {
      "name": "Acoustic Kernel",
      "status": "Deployed",
      "tech": ["Web Audio", "React"]
    },
    {
      "name": "JARVIS Uplink",
      "status": "Active",
      "tech": ["SpeechRecognition"]
    }
  ]
}`,
    'requirements.txt': `react>=18.2.0
tailwindcss>=3.3.0
react-draggable>=4.4.5
glassmorphism-ui==1.0.0`
  };

  return (
    <div className="flex h-full w-full bg-[#1e1e2e]/90 text-gray-300 font-mono text-sm">
      {/* LEFT PANEL: File Explorer */}
      <div className="w-48 bg-black/20 border-r border-white/10 flex flex-col">
        <div className="px-4 py-2 text-[10px] font-bold tracking-widest text-gray-500 uppercase border-b border-white/5">
          Explorer
        </div>
        <div className="p-2 flex-1 overflow-y-auto">
          <div className="flex items-center gap-2 text-indigo-400 font-semibold mb-2 px-2 text-xs">
            <span>v</span> PORTFOLIO
          </div>
          {Object.keys(files).map((file) => (
            <div 
              key={file}
              onClick={() => setActiveFile(file)}
              className={`px-6 py-1 cursor-pointer transition-colors text-xs flex items-center gap-2 ${
                activeFile === file 
                  ? 'bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-500' 
                  : 'hover:bg-white/5 text-gray-400 border-l-2 border-transparent'
              }`}
            >
              <span className="text-[10px]">
                {file.endsWith('.py') ? '🐍' : file.endsWith('.json') ? '📦' : '📄'}
              </span>
              {file}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL: Code Editor */}
      <div className="flex-1 flex flex-col bg-transparent overflow-hidden">
        {/* Editor Tabs */}
        <div className="flex bg-black/10 border-b border-white/10">
          <div className="px-4 py-2 bg-[#1e1e2e]/80 border-t-2 border-indigo-500 text-indigo-200 text-xs flex items-center gap-2 min-w-[120px]">
            {activeFile.endsWith('.py') ? '🐍' : activeFile.endsWith('.json') ? '📦' : '📄'}
            {activeFile}
            <span className="ml-auto text-gray-500 hover:text-white cursor-pointer select-none">x</span>
          </div>
        </div>

        {/* Code Area */}
        <div className="flex-1 overflow-auto p-4 flex gap-4">
          {/* Line Numbers */}
          <div className="flex flex-col text-right text-gray-600 select-none text-xs">
            {files[activeFile].split('\n').map((_, i) => (
              <span key={i} className="leading-relaxed">{i + 1}</span>
            ))}
          </div>
          
          {/* Actual Code (Simulated Syntax Highlighting) */}
          <pre className="flex-1 text-xs leading-relaxed outline-none whitespace-pre-wrap">
            {activeFile.endsWith('.py') ? (
              <code dangerouslySetInnerHTML={{
                __html: files[activeFile]
                  .replace(/def |print|for |if |in |return /g, match => `<span class="text-pink-400 font-bold">${match}</span>`)
                  .replace(/".*?"/g, match => `<span class="text-yellow-300">${match}</span>`)
                  .replace(/#.*/g, match => `<span class="text-gray-500 italic">${match}</span>`)
                  .replace(/build_portfolio|load_module/g, match => `<span class="text-blue-400">${match}</span>`)
              }} />
            ) : activeFile.endsWith('.json') ? (
              <code dangerouslySetInnerHTML={{
                __html: files[activeFile]
                  .replace(/".*?":/g, match => `<span class="text-blue-400">${match}</span>`)
                  .replace(/".*?"/g, match => `<span class="text-yellow-300">${match}</span>`)
              }} />
            ) : (
              <code className="text-gray-300">{files[activeFile]}</code>
            )}
          </pre>
        </div>
        
        {/* Bottom Status Bar */}
        <div className="h-6 bg-indigo-500 text-white flex items-center px-4 text-[10px] justify-between">
          <div className="flex gap-4">
            <span>PyCharm Portfolio Edition</span>
            <span>{activeFile.endsWith('.py') ? 'Python 3.11' : 'Text'}</span>
          </div>
          <div>UTF-8</div>
        </div>
      </div>
    </div>
  );
}
