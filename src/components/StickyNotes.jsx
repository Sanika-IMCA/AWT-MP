import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function StickyNotes() {
  const [note, setNote] = useState('LOADING...');

  useEffect(() => {
    const fetchNote = async () => {
      const { data } = await supabase.from('global_config').select('value').eq('id', 'shared_note').single();
      if (data) setNote(data.value);
    };
    fetchNote();
  }, []);

  const saveNote = async (val) => {
    setNote(val);
    await supabase.from('global_config').upsert({ id: 'shared_note', value: val });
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
