import React, { useEffect, useState } from 'react';

const MY_ID = Math.random().toString(36).substring(2, 9);
const MY_COLOR = `hsl(${Math.floor(Math.random() * 360)}, 100%, 50%)`;

export default function MultiplayerCursors() {
  const [cursors, setCursors] = useState({});

  useEffect(() => {
    const ablyKey = import.meta.env.VITE_ABLY_KEY;
    if (!ablyKey) return;

    let ably;
    let channel;

    import('ably').then(({ default: Ably }) => {
      ably = new Ably.Realtime(ablyKey);
      channel = ably.channels.get('os-multiplayer');

      channel.subscribe('cursor-move', (message) => {
        if (message.data.id !== MY_ID) {
          setCursors((prev) => ({
            ...prev,
            [message.data.id]: {
              x: message.data.x,
              y: message.data.y,
              color: message.data.color,
              lastUpdate: Date.now(),
            },
          }));
        }
      });

      let lastPublish = 0;
      const handleMouseMove = (e) => {
        const now = Date.now();
        if (now - lastPublish < 50) return;
        lastPublish = now;
        channel.publish('cursor-move', {
          id: MY_ID,
          x: e.clientX,
          y: e.clientY,
          color: MY_COLOR
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      const interval = setInterval(() => {
        const now = Date.now();
        setCursors(prev => {
          const next = { ...prev };
          Object.keys(next).forEach(id => {
            if (now - next[id].lastUpdate > 5000) delete next[id];
          });
          return next;
        });
      }, 2000);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        ably.close();
        clearInterval(interval);
      };
    }).catch(console.error);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {Object.entries(cursors).map(([id, cursor]) => (
        <div
          key={id}
          className="absolute transition-all duration-100 ease-out"
          style={{ left: cursor.x, top: cursor.y }}
        >
          <svg width="22" height="28" viewBox="0 0 18 24" fill={cursor.color}>
            <path d="M0 0L18 10.5L9.5 12.5L12.5 24L8 24L5 13.5L0 18.5V0Z" stroke="white" strokeWidth="1.5"/>
          </svg>
          <div 
            className="ml-4 px-2 py-0.5 rounded text-[10px] text-white font-mono bg-black/50 border border-white/20"
            style={{ color: cursor.color }}
          >
            Guest_{id}
          </div>
        </div>
      ))}
    </div>
  );
}
