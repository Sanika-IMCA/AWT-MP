import React, { useEffect, useState } from 'react';
import * as Ably from 'ably';

export default function GhostCursor() {
  const [peers, setPeers] = useState({});
  const myName = localStorage.getItem('os_username') || 'GUEST';

  useEffect(() => {
    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const channel = ably.channels.get('cursor-sync');

    channel.subscribe('move', (msg) => {
      if (msg.connectionId === ably.connection.id) return;
      setPeers(prev => ({ ...prev, [msg.connectionId]: msg.data }));
    });

    const handleMove = (e) => {
      channel.publish('move', { x: e.clientX, y: e.clientY, name: myName });
    };

    window.addEventListener('mousemove', handleMove);
    return () => { window.removeEventListener('mousemove', handleMove); ably.close(); };
  }, [myName]);

  return (
    <>
      {Object.keys(peers).map((id) => (
        <div 
          key={id}
          className="fixed pointer-events-none z-[9999] transition-transform duration-75 ease-out"
          style={{ transform: `translate(${peers[id].x}px, ${peers[id].y}px)` }}
        >
          <div className="text-[8px] text-white font-mono bg-black border border-current px-1 whitespace-nowrap">
            {peers[id].name || 'UNIDENTIFIED_NODE'}
          </div>
          <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_5px_white]" />
        </div>
      ))}
    </>
  );
}
