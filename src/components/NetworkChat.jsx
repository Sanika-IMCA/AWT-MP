import React, { useState, useRef, useEffect } from 'react';

export default function NetworkChat() {
  const [messages, setMessages] = useState([
    { sender: 'System', text: 'Secure channel established. How can I help you connect with Sanika?', time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const newMsg = { sender: 'Guest', text: input, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
    setMessages(prev => [...prev, newMsg]);
    setInput('');
    
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'System', 
        text: "Message logged. Sanika will review this when she's back online. (This is a simulated auto-reply!)", 
        time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
      }]);
    }, 1000);
  };

  return (
    <div className="h-full w-full flex flex-col bg-transparent text-gray-200">
      {/* Header */}
      <div className="p-3 border-b border-white/10 bg-white/5 flex items-center gap-3">
        <div className="relative">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-xs font-bold shadow-lg">SYS</div>
          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border border-[#1e1e2e] rounded-full"></div>
        </div>
        <div>
          <div className="text-sm font-bold text-white">Comms Relay</div>
          <div className="text-[10px] text-green-400 font-semibold tracking-wide">Online</div>
        </div>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.sender === 'Guest' ? 'items-end' : 'items-start'}`}>
            <div className="text-[9px] text-gray-500 mb-1 px-1 font-mono uppercase tracking-wider">{msg.sender} • {msg.time}</div>
            <div className={`px-4 py-2.5 max-w-[80%] text-sm rounded-2xl ${
              msg.sender === 'Guest' 
                ? 'bg-indigo-500 text-white rounded-br-sm shadow-[0_0_15px_rgba(99,102,241,0.3)]' 
                : 'bg-[#181825]/80 backdrop-blur-md border border-white/10 text-gray-200 rounded-bl-sm'
            }`}>
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      
      {/* Input Area */}
      <div className="p-3 bg-black/20 border-t border-white/10">
        <form onSubmit={handleSend} className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Send a message..." 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-indigo-500/50 transition-colors"
          />
          <button type="submit" className="bg-indigo-500 hover:bg-indigo-400 w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]">
            <span className="text-white transform rotate-45 -mt-0.5 ml-0.5 text-lg">✈</span>
          </button>
        </form>
      </div>
    </div>
  );
}
