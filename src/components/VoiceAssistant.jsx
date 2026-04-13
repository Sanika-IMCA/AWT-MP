import React, { useEffect, useState, useRef } from 'react';

export default function VoiceAssistant({ openApp }) {
  const [transcript, setTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isActivated, setIsActivated] = useState(false);
  const recognitionRef = useRef(null);
  const intentionalStop = useRef(false);
  const clearTimer = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    // THE FIX: Set to false. Listen once, process, stop, and let the loop restart it cleanly.
    recognition.continuous = false; 
    recognition.interimResults = false;
    recognition.lang = 'en-US';
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onerror = (event) => {
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        intentionalStop.current = true;
        setIsActivated(false);
      }
    };

    // The Pulse Loop: Every time it stops, force it back on immediately
    recognition.onend = () => {
      setIsListening(false);
      if (!intentionalStop.current) {
        setTimeout(() => {
          try { recognition.start(); } catch(e) {}
        }, 300); // 300ms is the sweet spot so Chrome doesn't crash
      }
    };

    recognition.onresult = (event) => {
      // Because continuous is false, the result is always exactly at index 0
      const text = event.results[0][0].transcript.toLowerCase();
      setTranscript(text);

      if (clearTimer.current) clearTimeout(clearTimer.current);
      clearTimer.current = setTimeout(() => setTranscript(''), 3000);

      // Execute Commands
      if (text.includes('paper')) {
        if (text.includes('open') || text.includes('launch')) {
          if (text.includes('cmd') || text.includes('terminal')) openApp('terminal');
          else if (text.includes('projects') || text.includes('work')) openApp('projects');
          else if (text.includes('about') || text.includes('bio')) openApp('about');
          else if (text.includes('skills') || text.includes('stats')) openApp('skills');
          else if (text.includes('network') || text.includes('chat')) openApp('network');
          else if (text.includes('mirror') || text.includes('camera')) openApp('mirror');
          else if (text.includes('game') || text.includes('vault')) openApp('vault');
          else if (text.includes('settings') || text.includes('env')) openApp('settings');
        }
      }
    };

    return () => {
      intentionalStop.current = true;
      if (recognitionRef.current) recognitionRef.current.stop();
      if (clearTimer.current) clearTimeout(clearTimer.current);
    };
  }, [openApp]);

  const toggleVoice = () => {
    if (!isActivated) {
      intentionalStop.current = false;
      setIsActivated(true);
      try { recognitionRef.current.start(); } catch(e) {}
    } else {
      intentionalStop.current = true;
      setIsActivated(false);
      if (recognitionRef.current) recognitionRef.current.stop();
      setTranscript('');
    }
  };

  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-[2000] flex flex-col items-center gap-1">
      <button 
        onClick={toggleVoice}
        className={`px-3 py-1 text-[9px] uppercase font-bold border transition-all ${
          isActivated 
            ? 'border-green-500 bg-green-500/20 text-green-500 shadow-[0_0_10px_#00ff00]' 
            : 'border-green-900 text-green-900 hover:border-green-500 hover:text-green-500'
        }`}
      >
        {isActivated ? (isListening ? 'VOICE_UPLINK_ACTIVE [O]' : 'RECALIBRATING...') : 'ENABLE_VOICE_UPLINK'}
      </button>

      {transcript && isActivated && (
        <div className="bg-black/90 border border-green-500 text-green-500 px-4 py-1 text-[10px] uppercase font-mono shadow-[0_0_15px_#00ff00] transition-opacity duration-300">
          {'>'} {transcript}
        </div>
      )}
    </div>
  );
}
