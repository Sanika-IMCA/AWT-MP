import React, { useState, useEffect } from 'react';

export default function StickyNotes() {
  const [note, setNote] = useState('LOADING...');

  useEffect(() => {
    fetch('/api/sticky')
      .then(res => res.json())
      .then(data => setNote(data.value || ''))
      .catch(() => setNote(''));
  }, []);

  const saveNote = (val) => {
    setNote(val);
    fetch('/api/sticky', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: val })
    }).catch(console.error);
  };

  return (
    <div className="h-full flex flex-col bg-yellow-900/10 p-2 font-mono">
      <div className="text-[10px] mb-2 text-yellow-500/50 underline text-center italic">SHARED_CLOUDPAD (SAVES TO DATABASE)</div>
      <textarea 
        value={note}
        onChange={(e) => saveNote(e.target.value)}
        className="flex-1 bg-transparent border border-yellow-900/30 p-2 text-yellow-500 outline-none resize-none text-xs"
        placeholder="Type something for others to see..."
      />
    </div>
  );
}
