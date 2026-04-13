import React, { useState, useEffect } from 'react';
import * as Ably from 'ably';

export default function StatusBar() {
  const [onlineCount, setOnlineCount] = useState(1);

  useEffect(() => {
    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const channel = ably.channels.get('presence-tracking');

    channel.presence.subscribe('enter', () => updateCount());
    channel.presence.subscribe('leave', () => updateCount());
    channel.presence.enter();

    const updateCount = async () => {
      const members = await channel.presence.get();
      setOnlineCount(members.length);
    };
    updateCount();

    return () => { channel.presence.leave(); ably.close(); };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-6 bg-black/80 border-b border-green-900 z-[2000] flex items-center justify-between px-4 text-[9px] uppercase tracking-widest text-green-500">
      <div className="flex gap-4">
        <span>SYSTEM: ONLINE</span>
        <span>NODE: ASIA-SOUTH</span>
      </div>
      <div className="flex gap-4">
        <span className="animate-pulse text-white">● {onlineCount} USERS_CONNECTED</span>
        <span>{new Date().toLocaleTimeString()}</span>
      </div>
    </div>
  );
}
