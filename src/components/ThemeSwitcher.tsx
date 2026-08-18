import React, { useState } from 'react';
import { Palette, Volume2, VolumeX } from 'lucide-react';
import { soundFX } from '../utils/audioSynth';

export type ThemeAccent = 'violet' | 'cyan' | 'emerald' | 'amber';

interface ThemeSwitcherProps {
  currentTheme: ThemeAccent;
  onThemeChange: (theme: ThemeAccent) => void;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, onThemeChange }) => {
  const [muted, setMuted] = useState(false);

  const themes: { id: ThemeAccent; label: string; bg: string }[] = [
    { id: 'violet', label: 'Violet', bg: 'bg-purple-500' },
    { id: 'cyan', label: 'Cyan', bg: 'bg-cyan-400' },
    { id: 'emerald', label: 'Emerald', bg: 'bg-emerald-400' },
    { id: 'amber', label: 'Amber', bg: 'bg-amber-400' },
  ];

  const toggleSound = () => {
    const isMuted = soundFX.toggleMute();
    setMuted(isMuted);
    if (!isMuted) soundFX.playClick();
  };

  return (
    <div className="flex items-center gap-2 glass-panel px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
      <Palette className="w-3.5 h-3.5 text-slate-400" />
      <div className="flex items-center gap-1.5">
        {themes.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              soundFX.playClick();
              onThemeChange(t.id);
            }}
            onMouseEnter={() => soundFX.playHover()}
            className={`w-3.5 h-3.5 rounded-full ${t.bg} transition-transform ${
              currentTheme === t.id ? 'scale-125 ring-2 ring-white' : 'opacity-60 hover:opacity-100'
            }`}
            title={`Switch to ${t.label} Theme`}
          />
        ))}
      </div>

      <div className="w-[1px] h-3 bg-white/10 mx-1" />

      <button
        onClick={toggleSound}
        onMouseEnter={() => soundFX.playHover()}
        className="text-slate-400 hover:text-white transition-colors"
        title={muted ? 'Unmute UI Sound FX' : 'Mute UI Sound FX'}
      >
        {muted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
      </button>
    </div>
  );
};
