import React, { useState } from "react";

interface AudioReaderProps {
  text: string; // The text content to read
}

const AudioReader: React.FC<AudioReaderProps> = ({ text }) => {
  const synth = window.speechSynthesis;
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const speak = () => {
    if (!text.trim()) return;

    stop(); // cancel previous
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.onend = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };
    synth.speak(utter);
    setIsPlaying(true);
    setIsPaused(false);
  };

  const pause = () => {
    if (synth.speaking && !synth.paused) {
      synth.pause();
      setIsPaused(true);
      setIsPlaying(false);
    }
  };

  const resume = () => {
    if (synth.paused) {
      synth.resume();
      setIsPaused(false);
      setIsPlaying(true);
    }
  };

  const stop = () => {
    synth.cancel();
    setIsPlaying(false);
    setIsPaused(false);
  };

  return (
    <div style={{ padding: "1rem", borderTop: "1px solid #ccc" }}>
      <h3>Audio Reader</h3>
      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={speak}>▶️ Play</button>
        <button onClick={pause}>⏸️ Pause</button>
        <button onClick={resume}>▶️ Resume</button>
        <button onClick={stop}>⏹️ Stop</button>
      </div>
      <div style={{ marginTop: "0.5rem" }}>
        {isPlaying && "🔊 Reading..."}
        {isPaused && "⏸️ Paused"}
        {!isPlaying && !isPaused && "⏹️ Stopped"}
      </div>
    </div>
  );
};

export default AudioReader;
