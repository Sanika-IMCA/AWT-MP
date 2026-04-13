import React, { useRef, useState } from 'react';

export default function Mirror() {
  const videoRef = useRef(null);
  const [active, setActive] = useState(false);

  const startCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({ video: true });
      videoRef.current.srcObject = stream;
      setActive(true);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="h-full flex flex-col bg-black border border-green-500/20 items-center justify-center p-4">
      {!active ? (
        <button onClick={startCapture} className="border border-green-500 text-green-500 p-4 hover:bg-green-500 hover:text-black font-bold text-xs">
          INITIALIZE_MIRROR_PROTOCOL
        </button>
      ) : (
        <video ref={videoRef} autoPlay className="w-full h-full object-contain grayscale brightness-150 contrast-150" />
      )}
    </div>
  );
}
