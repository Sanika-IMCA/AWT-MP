import React, { useState } from 'react';

export default function Terminal({ openApp }) {
  const [history, setHistory] = useState(['SYSTEM_v1.0 READY...', 'TYPE "HELP" FOR COMMANDS.']);
  const [input, setInput] = useState('');

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    const parts = cmd.split(' ');
    let response = `COMMAND NOT FOUND: ${cmd}`;

    if (cmd === 'help') {
      response = 'AVAILABLE: HELP, CLEAR, ABOUT, PROJECTS, NICK [NAME], APPS';
    } else if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    } else if (cmd === 'apps') {
      response = 'LAUNCHING SYSTEM_MENU...';
      openApp('menu');
    } else if (parts[0] === 'nick' && parts[1]) {
      const newName = parts[1].toUpperCase();
      localStorage.setItem('os_username', newName);
      response = `IDENTITY UPDATED TO: ${newName}. REBOOTING...`;
      setTimeout(() => window.location.reload(), 1500);
    } else if (cmd === 'projects') {
      openApp('projects');
      response = 'OPENING WORK.BIN...';
    }

    setHistory([...history, `> ${input}`, response]);
    setInput('');
  };

  return (
    <div className="h-full bg-black text-green-500 font-mono p-2 text-xs overflow-hidden flex flex-col">
      <div className="flex-1 overflow-y-auto mb-2 custom-scrollbar">
        {history.map((line, i) => (
          <div key={i} className="mb-1 leading-tight">{line}</div>
        ))}
      </div>
      <form onSubmit={handleCommand} className="flex">
        <span className="mr-2">{">"}</span>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent outline-none flex-1 text-green-400"
          autoFocus
        />
      </form>
    </div>
  );
}
