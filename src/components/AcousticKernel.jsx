import React, { useEffect, useState } from 'react';

export default function AcousticKernel() {
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    let audioContext, analyser, microphone, javascriptNode;

    const startAudio = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);
        javascriptNode = audioContext.createScriptProcessor(2048, 1, 1);

        analyser.smoothingTimeConstant = 0.8;
        analyser.fftSize = 1024;

        microphone.connect(analyser);
        analyser.connect(javascriptNode);
        javascriptNode.connect(audioContext.destination);

        javascriptNode.onaudioprocess = () => {
          const array = new Uint8Array(analyser.frequencyBinCount);
          analyser.getByteFrequencyData(array);
          let values = 0;
          for (let i = 0; i < array.length; i++) { values += array[i]; }
          const average = values / array.length;
          setVolume(Math.round(average));
          // Export volume to a global CSS variable for other components to use
          document.documentElement.style.setProperty('--sys-volume', `${average / 50}`);
        };
      } catch (err) { console.warn("Audio Context Blocked or No Mic"); }
    };

    startAudio();
    return () => { if(audioContext) audioContext.close(); };
  }, []);

  return (
    <div className="fixed bottom-12 right-6 z-[1000] flex items-center gap-2 pointer-events-none">
      <div className="text-[8px] text-green-900 uppercase font-bold">Acoustic_Feed:</div>
      <div className="w-12 h-1 bg-black border border-green-900 overflow-hidden">
        <div className="h-full bg-green-500 transition-all duration-75" style={{ width: `${Math.min(volume * 2, 100)}%` }} />
      </div>
    </div>
  );
}
