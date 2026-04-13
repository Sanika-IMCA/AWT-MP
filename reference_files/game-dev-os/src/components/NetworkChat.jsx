import React, { useState, useEffect, useRef } from 'react';
import * as Ably from 'ably';
import { supabase } from '../supabaseClient';

export default function NetworkChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [username] = useState(localStorage.getItem('os_username') || `GUEST_${Math.random().toString(36).substring(2, 5).toUpperCase()}`);
  const scrollRef = useRef(null);
  const [channel, setChannel] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const { data, error } = await supabase.from('chat_messages').select('*').order('created_at', { ascending: false }).limit(50);
        if (data) setMessages(data.reverse().map(m => ({ 
          user: m.username, 
          text: m.content, 
          color: '#00ff00', 
          time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) 
        })));
      } catch (err) { console.error("DB Error:", err); }
    };
    fetchHistory();

    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const chatChannel = ably.channels.get('global-chat');
    setChannel(chatChannel);

    chatChannel.subscribe('message', (msg) => {
      setMessages((prev) => [...prev, msg.data].slice(-100));
    });

    return () => ably.close();
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || !channel) return;

    const msgData = {
      user: username,
      text: input,
      color: '#00ff00',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    channel.publish('message', msgData);
    setInput('');

    try {
      await supabase.from('chat_messages').insert([
        { username: msgData.user, content: msgData.text, color: msgData.color }
      ]);
    } catch (err) { console.error("Post Error:", err); }
  };

  return (
    <div className="flex flex-col h-full bg-black text-green-500 font-mono p-2 border border-green-900">
      <div className="flex justify-between text-[9px] opacity-50 mb-2 border-b border-green-900 pb-1">
        <span>ID: {username}</span>
        <span>STATUS: ACTIVE</span>
      </div>
      <div className="flex-1 overflow-y-auto mb-2 space-y-1" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className="text-[11px]">
            <span className="opacity-30">[{m.time}]</span> <span className="text-white">{m.user}:</span> <span className="text-green-400">{m.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} className="flex border-t border-green-900 pt-2">
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          className="bg-transparent outline-none flex-1 text-xs text-white" 
          placeholder="ENTER_MESSAGE..." 
          autoFocus 
        />
      </form>
    </div>
  );
}
