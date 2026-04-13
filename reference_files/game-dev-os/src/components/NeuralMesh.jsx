import React, { useRef, useEffect } from 'react';
import * as Ably from 'ably';

export default function NeuralMesh() {
  const canvasRef = useRef(null);
  const peers = useRef({});

  useEffect(() => {
    const ably = new Ably.Realtime(import.meta.env.VITE_ABLY_KEY);
    const channel = ably.channels.get('mesh-sync');
    const ctx = canvasRef.current.getContext('2d');

    channel.subscribe('pos', (msg) => {
      peers.current[msg.connectionId] = { x: msg.data.x, y: msg.data.y, lastSeen: Date.now() };
    });

    const animate = () => {
      if (!canvasRef.current) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const peerIds = Object.keys(peers.current);
      ctx.strokeStyle = 'rgba(0, 255, 0, 0.1)';
      ctx.lineWidth = 0.5;

      peerIds.forEach((id, i) => {
        const p1 = peers.current[id];
        for (let j = i + 1; j < peerIds.length; j++) {
          const p2 = peers.current[peerIds[j]];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 300) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
        if (Date.now() - p1.lastSeen > 3000) delete peers.current[id];
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleMove = (e) => channel.publish('pos', { x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove);
    return () => { window.removeEventListener('mousemove', handleMove); ably.close(); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" width={window.innerWidth} height={window.innerHeight} />;
}
