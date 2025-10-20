// BackgroundAudioPlayer.jsx
// React component (default export) — drop into your React app (e.g. src/components/BackgroundAudioPlayer.jsx)
// Usage examples (don't forget to add an actual audio file in public/ or import one):
// <BackgroundAudioPlayer src="/audio/ambient.mp3" loop={true} volume={0.6} />

import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundAudioPlayer({ src, loop = true, volume = 0.5 }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [requiresInteraction, setRequiresInteraction] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = loop;
    audio.volume = volume;

    // Try autoplay — many browsers block autoplay without interaction
    const tryPlay = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (err) {
        // Autoplay blocked — show a small tap-to-enable control to the user
        setRequiresInteraction(true);
        setIsPlaying(false);
      }
    };

    tryPlay();

    const timeUpdate = () => {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    };

    audio.addEventListener('timeupdate', timeUpdate);
    audio.addEventListener('loadedmetadata', () => setDuration(audio.duration || 0));

    return () => {
      audio.removeEventListener('timeupdate', timeUpdate);
    };
  }, [src, loop, volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
        setRequiresInteraction(false);
      } catch (err) {
        // still blocked
        setRequiresInteraction(true);
      }
    }
  };

  const onSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const val = parseFloat(e.target.value);
    audio.currentTime = val;
    setProgress(val);
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />

      {/* Small floating control in bottom-right */}
      <div className="fixed right-4 bottom-4 z-50">
        <div className="flex items-center space-x-2 bg-white/90 dark:bg-black/70 backdrop-blur-sm rounded-full p-2 shadow-lg">
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause background audio' : 'Play background audio'}
            className="w-10 h-10 rounded-full flex items-center justify-center border transition-transform hover:scale-105"
          >
            {/* simple icon using unicode — replace with svg/icon lib if you like */}
            {isPlaying ? '⏸' : '▶️'}
          </button>

          <div className="hidden sm:flex items-center space-x-2 px-2">
            <button onClick={toggleMute} aria-label="Toggle mute" className="text-sm">
              {muted ? '🔇' : '🔊'}
            </button>

            <div className="flex items-center space-x-2">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={progress}
                onChange={onSeek}
                className="w-40"
              />
              <div className="text-xs w-16 text-right tabular-nums">
                {duration ? `${Math.floor(progress/60)}:${String(Math.floor(progress%60)).padStart(2,'0')} / ${Math.floor(duration/60)}:${String(Math.floor(duration%60)).padStart(2,'0')}` : '--:--'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* If autoplay blocked, show a small unobtrusive call-to-action */}
      {requiresInteraction && (
        <div className="fixed left-1/2 transform -translate-x-1/2 bottom-24 z-50">
          <div className="bg-white/95 dark:bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-md flex items-center space-x-3">
            <div className="text-sm">Tap to enable background audio</div>
            <button onClick={togglePlay} className="px-3 py-1 rounded-md border">
              Enable
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/*
Notes & integration tips:
- Browsers often block autoplay with sound. The component attempts autoplay on mount and falls back to showing a small "Enable" CTA.
- Put your audio files in public/audio/ so you can reference them as "/audio/yourfile.mp3" or import them and pass as `src`.
- This component uses Tailwind CSS classes. If you don't use Tailwind, either install it or convert the classes to your CSS.
- Replace the simple emoji icons with SVGs or an icon library (lucide-react, heroicons, etc.) for production.
- Accessibility: aria-labels present. Consider adding keyboard shortcuts (space to toggle) if you want.
*/
