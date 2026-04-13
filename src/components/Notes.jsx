import React, { useState, useEffect } from 'react';

export default function Notes() {
  const [note, setNote] = useState('Loading securely from database...');
  const [status, setStatus] = useState('Connecting...');

  // Fetch data from Express backend when app opens
  useEffect(() => {
    fetch('https://os-backend-sp84.onrender.com/api/notes')
      .then(res => res.json())
      .then(data => {
        setNote(data.text);
        setStatus('Synced');
      })
      .catch(() => setStatus('Offline mode'));
  }, []);

  // Save data to Express backend when typing stops (Debounced)
  useEffect(() => {
    if (status === 'Connecting...') return;
    
    setStatus('Saving...');
    const timer = setTimeout(() => {
      fetch('https://os-backend-sp84.onrender.com/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: note })
      })
      .then(() => setStatus('Saved to MongoDB'))
      .catch(() => setStatus('Save failed'));
    }, 1000); // Waits 1 second after you stop typing to save

    return () => clearTimeout(timer);
  }, [note]);

  return (
    <div className="h-full w-full bg-transparent p-4 flex flex-col">
      <div className="flex items-center justify-between mb-2 px-2">
        <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Database Notes</span>
        <span className={`text-[10px] font-semibold ${status.includes('Saved') ? 'text-green-400' : 'text-gray-400'}`}>
          {status}
        </span>
      </div>
      <textarea 
        value={note}
        onChange={(e) => setNote(e.target.value)}
        className="flex-1 w-full bg-[#181825]/40 backdrop-blur-md border border-white/10 rounded-xl p-4 text-sm text-gray-200 outline-none resize-none shadow-inner custom-scrollbar focus:border-indigo-500/50 transition-colors"
        spellCheck="false"
      />
    </div>
  );
}
