import React, { useState, useEffect, useRef } from 'react';

export default function Terminal({ openApp }) {
  const [history, setHistory] = useState([
    { text: 'System OS v2.0 initialized...', type: 'system' },
    { text: 'Type "help" for a list of available commands.', type: 'info' }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);
  const [username, setUsername] = useState(localStorage.getItem('os_username') || 'guest');

  // Auto-scroll to the bottom whenever history changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleCommand = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const cmd = input.toLowerCase().trim();
    const parts = cmd.split(' ');
    
    const newEntry = { text: `${username}@os ~ % ${input}`, type: 'input' };
    let response = { text: `Command not found: ${cmd}`, type: 'error' };

    if (cmd === 'help') {
      response = { text: 'Available: help, clear, about, projects, nick [name]', type: 'success' };
    } else if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (parts[0] === 'nick' && parts[1]) {
      const newName = parts[1].toLowerCase();
      localStorage.setItem('os_username', newName);
      setUsername(newName);
      response = { text: `Identity updated to: ${newName}.`, type: 'success' };
    } else if (cmd === 'projects') {
      openApp('projects');
      response = { text: 'Launching Projects IDE...', type: 'success' };
    } else if (cmd === 'about') {
      openApp('about');
      response = { text: 'Fetching user bio...', type: 'success' };
    }

    setHistory(prev => [...prev, newEntry, response]);
    setInput('');
  };

  return (
    <div className="h-full w-full bg-[#11111b]/80 backdrop-blur-md text-gray-300 font-mono p-4 text-sm overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto mb-2 custom-scrollbar pr-2">
        {history.map((line, i) => (
          <div key={i} className={`mb-1 leading-relaxed tracking-wide ${
            line.type === 'input' ? 'text-indigo-300' : 
            line.type === 'error' ? 'text-red-400' : 
            line.type === 'success' ? 'text-green-400' : 
            line.type === 'system' ? 'text-purple-400 font-bold' : 'text-gray-400'
          }`}>
            {line.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={handleCommand} className="flex items-center mt-2 border-t border-white/10 pt-3">
        <span className="mr-3 text-indigo-400 font-bold">{username}@os ~ %</span>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent outline-none flex-1 text-gray-200"
          autoFocus
          spellCheck="false"
          autoComplete="off"
        />
      </form>
    </div>
  );
}
