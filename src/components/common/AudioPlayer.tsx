import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface AudioPlayerProps {
  text: string;
  label?: string;
  slowOption?: boolean;
  className?: string;
  buttonSize?: 'sm' | 'md' | 'lg';
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  text,
  label,
  slowOption = true,
  className = '',
  buttonSize = 'md'
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rate, setRate] = useState<number>(1.0);

  const playFallback = (cleanText: string) => {
    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodeURIComponent(cleanText.slice(0, 200))}`;
      const audio = new Audio(url);
      audio.playbackRate = rate;
      audio.onplay = () => setIsPlaying(true);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);
      audio.play().catch(() => setIsPlaying(false));
    } catch (e) {
      setIsPlaying(false);
    }
  };

  const speak = (speedRate: number) => {
    sounds.playClick();
    setRate(speedRate);

    const cleanText = text.replace(/[*#_~]/g, '').replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
    if (!cleanText) return;

    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      playFallback(cleanText);
      return;
    }

    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = 'en-US';
      utterance.rate = speedRate;

      let started = false;
      utterance.onstart = () => {
        started = true;
        setIsPlaying(true);
      };
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => {
        setIsPlaying(false);
        playFallback(cleanText);
      };

      if (synth.paused) {
        synth.resume();
      }

      synth.speak(utterance);

      if (synth.paused) {
        synth.resume();
      }

      setTimeout(() => {
        if (synth.paused) {
          synth.resume();
        }
        if (!started && !synth.speaking) {
          playFallback(cleanText);
        }
      }, 300);
    } catch (e) {
      playFallback(cleanText);
    }
  };

  const btnClasses = {
    sm: 'p-2 text-sm',
    md: 'p-3 text-base',
    lg: 'p-4 text-lg'
  }[buttonSize];

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        onClick={() => speak(1.0)}
        type="button"
        className={`flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold shadow-md transition-all ${btnClasses}`}
        title="Nghe phát âm chuẩn (Normal speed)"
      >
        {isPlaying && rate === 1.0 ? <VolumeX className="w-5 h-5 animate-pulse" /> : <Volume2 className="w-5 h-5" />}
        {label && <span>{label}</span>}
      </button>

      {slowOption && (
        <button
          onClick={() => speak(0.7)}
          type="button"
          className="flex items-center justify-center gap-1 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-800 font-medium px-3 py-2 text-xs transition-all active:scale-95"
          title="Nghe phát âm chậm (Slow speed)"
        >
          🐢 <span>Chậm</span>
        </button>
      )}
    </div>
  );
};
