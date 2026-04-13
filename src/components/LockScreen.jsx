import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LockScreen() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    `Last login: ${new Date().toString().split(' GMT')[0]} on ttys006`
  ]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Keep focus locked on the input so they don't have to click
  useEffect(() => {
    const focusInput = () => inputRef.current?.focus();
    window.addEventListener('click', focusInput);
    focusInput();
    return () => window.removeEventListener('click', focusInput);
  }, []);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = input.trim();
    
    // Echo the command to history
    setHistory(prev => [...prev, (
      <div key={prev.length} className="flex gap-2">
        <span className="text-[#50fa7b] font-bold">➜</span>
        <span className="text-[#8be9fd] font-bold">~</span>
        <span>{cmd}</span>
      </div>
    )]);

    if (cmd.toLowerCase() === 'startx' || cmd.toLowerCase() === 'login' || cmd === '') {
      setHistory(prev => [...prev, <div key="booting" className="text-gray-400 mt-1">Booting graphical interface...</div>]);
      setTimeout(() => {
        localStorage.setItem('os_username', 'root');
        navigate('/desktop');
      }, 800);
    } else if (cmd.toLowerCase() === 'help') {
      setHistory(prev => [...prev, <div key="help" className="mt-1">Available commands: <br/> - <span className="font-bold text-[#f1fa8c]">startx</span> : Boot into OS graphical interface<br/> - <span className="font-bold text-[#f1fa8c]">help</span>   : Show this message</div>]);
    } else {
      setHistory(prev => [...prev, <div key="err" className="text-[#ff5555] mt-1">zsh: command not found: {cmd}</div>]);
    }
    
    setInput('');
  };

  return (
    <div className="h-screen w-screen bg-black text-[#f8f8f2] font-mono p-2 overflow-hidden text-sm md:text-base selection:bg-gray-700">
      <div className="max-w-full mx-auto flex flex-col gap-1 p-2">
        {history.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
        
        <form onSubmit={handleCommand} className="flex items-center gap-2 mt-1">
          <span className="text-[#50fa7b] font-bold">➜</span>
          <span className="text-[#8be9fd] font-bold">~</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="bg-transparent border-none outline-none text-[#f8f8f2] flex-1 w-full caret-gray-400"
            spellCheck="false"
            autoComplete="off"
            autoFocus
          />
        </form>
      </div>
    </div>
  );
}
