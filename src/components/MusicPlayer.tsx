'use client';

import React, { useRef, useState, useEffect } from 'react';
import { DataMusic, type Music } from '@/public/data/data';
import { ArrowBigLeft, CloudUpload, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';

type MusicPlayerProps = {
  playlist?: Music[];
  currentTrackIndex?: number;
  setCurrentTrackIndex?: (index: number | ((prev: number) => number)) => void;
  setPlaylist?: React.Dispatch<React.SetStateAction<Music[]>>;
};

export default function MusicPlayer({
  playlist: externalPlaylist,
  currentTrackIndex: externalIndex,
  setCurrentTrackIndex: externalSetIndex,
  setPlaylist: externalSetPlaylist,
}: MusicPlayerProps) {

  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [internalPlaylist, setInternalPlaylist] = useState<Music[]>(DataMusic);
  const [internalIndex, setInternalIndex] = useState(0);

  const playlist = externalPlaylist ?? internalPlaylist;
  const currentTrackIndex = externalIndex ?? internalIndex;
  const setCurrentTrackIndex = externalSetIndex ?? setInternalIndex;
  const setPlaylist = externalSetPlaylist ?? setInternalPlaylist;

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);

  const currentTrack = playlist[currentTrackIndex];

  const formatTime = (seconds: number): string => {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.pause();
    else audio.play();
    setIsPlaying(!isPlaying);
  };

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentTrack) return;

    const handleTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(audio.currentTime);
        setDuration(audio.duration);
      }
    };

    const handleEnded = () => playNext();

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.volume = volume / 100;

    if (isPlaying) {
      audio.play().catch(console.error);
    }

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex, isPlaying, volume, currentTrack]);

  return (
    <>
      <audio ref={audioRef} src={currentTrack?.url} />

      <div className="fixed bottom-0 left-0 w-full bg-white/5 backdrop-blur-md border-t border-white/20 px-8 py-5 flex items-center justify-between text-white z-50">

        <div className="flex items-center gap-4 w-1/4">
          <img
            src={currentTrack?.image}
            alt={currentTrack?.name}
            className="w-16 h-16 rounded-lg object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold line-clamp-1">{currentTrack?.name}</p>
            <span className="text-xs text-gray-400">{currentTrack?.author}</span>
          </div>
        </div>

        <div className="flex flex-col items-center w-2/4">
          <div className="flex items-center gap-8 text-2xl mb-3">
            <button onClick={playPrev} className="hover:text-white/80 transition cursor-pointer">
              <SkipBack />
            </button>

            <button
              onClick={togglePlay}
              className="text-4xl hover:scale-110 transition cursor-pointer"
            >
              {isPlaying ? <Pause /> : <Play />}
            </button>

            <button onClick={playNext} className="hover:text-white/80 transition cursor-pointer">
              <SkipForward />
            </button>
          </div>

          <div className="flex items-center gap-3 w-full max-w-md text-xs">
            <span className="tabular-nums w-10 text-right">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={(e) => {
                const audio = audioRef.current;
                if (audio && audio.duration) {
                  audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
                }
              }}
              className="flex-1 h-1 accent-white cursor-pointer"
            />
            <span className="tabular-nums w-10">{formatTime(duration)}</span>
          </div>

        </div>

        <div className="flex items-center gap-3 w-1/4 justify-end">
          <span
            className="text-xl opacity-80 cursor-pointer"
            onClick={() => setVolume(volume === 0 ? 60 : 0)}
          >
            {volume === 0 ? <VolumeX /> : <Volume2 />}
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-28 h-1 accent-white cursor-pointer"
          />
        </div>

        
      </div>

    </>
  );
}