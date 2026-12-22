import React, { useState } from 'react';
import { Music, Volume2, VolumeX, Play, Pause, ChevronDown, ChevronUp, Sparkles, Heart, Sun, Moon, Edit3, Lock } from 'lucide-react';
import { PageId, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';

interface DynamicIslandProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  musicTitle?: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  isEditMode?: boolean;
  onToggleEditMode?: () => void;
  onOpenEditStudio?: () => void;
}

export const DynamicIsland: React.FC<DynamicIslandProps> = ({
  currentPage,
  onSelectPage,
  isPlaying,
  onTogglePlay,
  musicTitle = 'Our Romantic Soundtrack 🎶',
  theme,
  onToggleTheme,
  isEditMode = false,
  onToggleEditMode,
  onOpenEditStudio,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [volume, setVolume] = useState(0.65);
  const [isMuted, setIsMuted] = useState(false);

  const handleVolumeChange = (newVal: number) => {
    setVolume(newVal);
    if (newVal === 0) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
    romanticSynth.setVolume(newVal);
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      romanticSynth.setVolume(volume || 0.65);
    } else {
      setIsMuted(true);
      romanticSynth.setVolume(0);
    }
  };

  const getPageTitle = (page: PageId) => {
    switch (page) {
      case 'intro':
        return '1/3 • First Impression';
      case 'message':
        return '2/3 • The Real Message';
      case 'reply':
        return '3/3 • Her Honest Reply';
    }
  };

  return (
    <div className="fixed top-2 sm:top-4 inset-x-0 z-50 flex justify-center px-2 sm:px-4 pointer-events-none">
      <div
        className={`pointer-events-auto transition-all duration-300 ease-out backdrop-blur-2xl border shadow-2xl ${
          theme === 'light'
            ? 'bg-white/90 border-pink-300/60 text-stone-900 shadow-pink-500/15'
            : 'bg-[#1a0f16]/90 border-pink-500/30 text-stone-100 shadow-pink-950/40'
        } ${
          isExpanded
            ? 'w-full max-w-md rounded-3xl p-4 sm:p-5'
            : 'rounded-full px-3 sm:px-4 py-1.5 sm:py-2 hover:border-pink-400/50 cursor-pointer'
        }`}
        onClick={() => {
          if (!isExpanded) setIsExpanded(true);
        }}
      >
        {/* Compact Bar Mode */}
        {!isExpanded && (
          <div className="flex items-center justify-between gap-2 sm:gap-3 text-xs sm:text-sm">
            {/* Page indicator pill */}
            <div className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-pink-950/60 text-pink-300 border border-pink-500/30 font-medium text-[11px] sm:text-xs shrink-0">
              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-pink-400 fill-pink-400/40 animate-pulse" />
              <span className="hidden sm:inline">{getPageTitle(currentPage)}</span>
              <span className="sm:hidden font-bold">
                {currentPage === 'intro' ? '1/3' : currentPage === 'message' ? '2/3' : '3/3'}
              </span>
            </div>

            {/* Now Playing indicator */}
            <div
              className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#1f111a]/90 hover:bg-[#2a1723] text-stone-200 transition-colors border border-pink-900/50 min-w-0"
              onClick={(e) => {
                e.stopPropagation();
                romanticSynth.playLightClick(100);
                onTogglePlay();
              }}
              title="Toggle romantic soundtrack"
            >
              {isPlaying ? (
                <div className="flex items-end gap-0.5 h-3.5 px-0.5 shrink-0">
                  <span className="w-0.5 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDuration: '0.8s' }}></span>
                  <span className="w-0.5 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDuration: '0.5s' }}></span>
                  <span className="w-0.5 h-1.5 bg-amber-400 rounded-full animate-bounce" style={{ animationDuration: '0.9s' }}></span>
                </div>
              ) : (
                <Music className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              )}
              <span className="truncate max-w-[80px] sm:max-w-[140px] font-medium text-amber-300 text-[11px] sm:text-xs">
                {isPlaying ? musicTitle : 'Play Music'}
              </span>
              <button className="text-stone-400 hover:text-white shrink-0">
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

            {/* Theme mode toggle button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleTheme();
              }}
              className="p-1 sm:p-1.5 rounded-full transition-colors border border-pink-500/30 hover:border-amber-400/60 bg-pink-950/40 text-amber-300"
              title={theme === 'light' ? 'Switch to Romantic Dark Mode' : 'Switch to Romantic Light Mode'}
            >
              {theme === 'light' ? <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            </button>

            {/* Creator Edit Mode & Edit Studio Button */}
            {(onOpenEditStudio || onToggleEditMode) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  romanticSynth.playLightClick(150);
                  if (onOpenEditStudio) {
                    onOpenEditStudio();
                  } else if (onToggleEditMode) {
                    onToggleEditMode();
                  }
                }}
                className={`p-1 sm:p-1.5 rounded-full transition-all border ${
                  isEditMode
                    ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md animate-pulse'
                    : 'bg-pink-950/40 text-stone-400 hover:text-amber-300 border-pink-500/30'
                }`}
                title={isEditMode ? 'Open Edit Studio' : 'Enter Creator Edit Mode (Passcode Required)'}
              >
                {isEditMode ? <Edit3 className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
              </button>
            )}

            {/* Expand indicator */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(true);
              }}
              className="text-stone-400 hover:text-pink-300 p-0.5 rounded-full transition-colors"
              aria-label="Expand Dynamic Island"
            >
              <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>
        )}

        {/* Expanded Controls Mode */}
        {isExpanded && (
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-pink-900/40 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></div>
                <span className="text-[11px] sm:text-xs font-semibold tracking-wider uppercase text-amber-300">
                  Romantic Soundtrack Player
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleTheme();
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-colors bg-pink-950/60 border-pink-500/40 text-amber-300 hover:border-amber-400"
                >
                  {theme === 'light' ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
                  <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsExpanded(false);
                  }}
                  className="text-stone-400 hover:text-white p-1 rounded-full hover:bg-pink-950/50 transition-colors"
                  aria-label="Collapse Dynamic Island"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Current Track & Playback button */}
            <div className="flex items-center justify-between bg-[#140b11]/90 p-3.5 rounded-2xl border border-pink-500/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-amber-500 flex items-center justify-center shadow-lg shadow-pink-900/30 shrink-0">
                  <Sparkles className="w-5 h-5 text-amber-100" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm font-semibold text-pink-100 truncate">{musicTitle}</h4>
                    {onOpenEditStudio && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          romanticSynth.playLightClick(150);
                          onOpenEditStudio();
                          setIsExpanded(false);
                        }}
                        className="px-2 py-0.5 rounded-md bg-pink-900/60 hover:bg-pink-800/60 border border-pink-500/40 text-[10px] text-amber-300 font-semibold shrink-0"
                      >
                        Change Song
                      </button>
                    )}
                  </div>
                  <p className="text-xs text-amber-300/90 truncate">Background Romantic Song</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePlay();
                }}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 flex items-center justify-center transition-transform active:scale-95 shadow-md shadow-pink-500/30 font-bold shrink-0"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>
            </div>

            {/* Volume & Mute */}
            <div className="flex items-center gap-3 pt-2 border-t border-pink-900/40">
              <button
                onClick={toggleMute}
                className="text-stone-300 hover:text-white transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-pink-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-300" />
                )}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={isMuted ? 0 : volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="w-full accent-pink-500 h-1.5 bg-[#140b11] rounded-lg cursor-pointer"
              />
              <span className="text-xs text-stone-400 font-mono w-9 text-right">
                {isMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>

            {/* Quick Page Jump */}
            <div className="pt-2 border-t border-pink-900/40 flex items-center justify-between text-xs">
              <span className="text-stone-400">Quick Jump:</span>
              <div className="flex gap-1.5">
                {(['intro', 'message', 'reply'] as PageId[]).map((page, idx) => (
                  <button
                    key={page}
                    onClick={() => {
                      onSelectPage(page);
                      setIsExpanded(false);
                    }}
                    className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-semibold shadow-sm shadow-pink-500/30'
                        : 'bg-[#140b11] text-stone-300 hover:bg-[#1f111a]'
                    }`}
                  >
                    Page {idx + 1}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
