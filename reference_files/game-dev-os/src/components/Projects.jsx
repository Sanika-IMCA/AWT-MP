import React, { useState, useEffect } from 'react';
import * as Ably from 'ably';

export default function Projects() {
  const [isLocked, setIsLocked] = useState(true);
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const channel = ably.channels.get('presence-tracking');

    const updateStatus = async () => {
      const members = await channel.presence.get();
      setUserCount(members.length);
      // Unlock if more than 1 user is present
      if (members.length > 1) setIsLocked(false);
      else setIsLocked(true);
    };

    channel.presence.subscribe('enter', updateStatus);
    channel.presence.subscribe('leave', updateStatus);
    channel.presence.enter();
    updateStatus();

    return () => { channel.presence.leave(); ably.close(); };
  }, []);

  const projects = [
    { name: "NeuralMesh OS", desc: "A distributed React-based operating system." },
    { name: "GhostProtocol", desc: "Presence-based cryptographic locker." }
  ];

  if (isLocked) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-4 bg-red-900/10 border border-red-500/30">
        <div className="text-3xl mb-2 text-red-500 animate-pulse">🔒 LOCKED</div>
        <p className="text-[10px] text-red-400 uppercase leading-tight">
          This folder is encrypted with Presence-Auth.<br/>
          <span className="text-white">Requirement: 2+ Users Online.</span><br/>
          Current Nodes: {userCount}/2
        </p>
        <p className="mt-4 text-[8px] opacity-50">INVITE SOMEONE TO THE URL TO DECRYPT</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-[10px] text-green-500 border-b border-green-900 pb-1 underline">DECRYPTED_SUCCESSFULLY</div>
      {projects.map((p, i) => (
        <div key={i} className="p-2 border border-green-500/30 hover:bg-green-500/10 transition-all cursor-crosshair">
          <h3 className="text-xs font-bold text-white">{p.name}</h3>
          <p className="text-[10px] text-green-500/70">{p.desc}</p>
        </div>
      ))}
    </div>
  );
}
