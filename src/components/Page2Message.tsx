import React, { useState, useRef, useEffect } from 'react';
import {
  Heart,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Shield,
} from 'lucide-react';
import { LoveMessageData, LovePromise, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';

interface Page2MessageProps {
  data: LoveMessageData;
  onUpdateData: (newData: Partial<LoveMessageData>) => void;
  onNextPage: () => void;
  onPrevPage: () => void;
  theme?: ThemeMode;
}

interface RomanticLetter {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  content: string;
}

export const Page2Message: React.FC<Page2MessageProps> = ({
  data,
  onNextPage,
  onPrevPage,
  theme = 'dark',
}) => {
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [selectedPromiseId, setSelectedPromiseId] = useState<string | null>(null);

  // Touch swipe state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Collection of 5 distinct, romantic love letters
  const romanticLetters: RomanticLetter[] = [
    {
      id: 'letter-1',
      tag: 'Soulmate Resonance',
      title: data.mainTitle || 'A Letter From My Heart',
      subtitle: 'The connection my soul has always known',
      content:
        data.mainLetter ||
        `Some connections feel older than time itself. From our very first conversation, it felt less like meeting a stranger and more like remembering someone my heart had always known.\n\nYou understand the quiet parts of me without needing explanation. In your eyes, I see clarity, patience, and a boundless warmth that makes every challenge feel conquerable.\n\nThank you for being my sanctuary, my partner, and my dearest confidante. Wherever life leads us next, walking beside you is the only path I want to take.`,
    },
    {
      id: 'letter-2',
      tag: 'Passionate Devotion',
      title: 'Every Sunrise With You',
      subtitle: 'My favorite thought in every waking moment',
      content: `Every single day since you walked into my life, you have been my favorite thought in the morning and my sweetest peace at night.\n\nYou don't just brighten ordinary moments—you turn them into memories I want to keep forever. In a world full of noise, your voice is my favorite melody, and your kindness is the anchor that holds me steady.\n\nI don't just admire who you are; I cherish every glance, every conversation, and every dream we share. You are my home, my spark, and the greatest love story I could ever ask to write.`,
    },
    {
      id: 'letter-3',
      tag: 'Playful & Sweet',
      title: 'My Favorite Distraction',
      subtitle: 'Impossibly charming and forever mine',
      content: `Let's be honest: you are impossibly charming, dangerously attractive, and the only person who can make me smile at my screen like an absolute fool.\n\nBetween our inside jokes, spontaneous adventures, and cozy late-night talks, you have completely stolen my attention—and I have zero intention of asking for it back.\n\nYou are my favorite distraction, my best friend, and the person I want to share every sunset, snack, and adventure with.`,
    },
    {
      id: 'letter-4',
      tag: 'Unconditional Promise',
      title: 'Through Every Season',
      subtitle: 'My sanctuary and everlasting adventure',
      content: `Love is not just found in grand gestures or starry nights; it is woven into the quiet mornings, the comforting silences, and the unwavering choice to stand by your side through every chapter.\n\nNo matter what seasons come our way, I promise to celebrate your triumphs, lift you when the world feels heavy, and love you more deeply with every passing year.\n\nYou are my sanctuary, my joy, and my forever adventure.`,
    },
    {
      id: 'letter-5',
      tag: 'Poetic Reverie',
      title: 'An Endless Symphony',
      subtitle: 'A harmony my soul was waiting to hear',
      content: `If my heart were music, every chord would spell your name. You have brought a harmony into my life that I never knew was missing until I heard you laugh for the very first time.\n\nIn your presence, time seems to slow down, allowing every shared glance and gentle touch to echo like a timeless melody in my soul.\n\nThank you for being the masterpiece of my life, my greatest inspiration, and my everlasting melody.`,
    },
  ];

  const currentLetter = romanticLetters[currentLetterIndex];

  const handleNextLetter = () => {
    romanticSynth.playLightClick(120);
    setCurrentLetterIndex((prev) => (prev + 1) % romanticLetters.length);
  };

  const handlePrevLetter = () => {
    romanticSynth.playLightClick(80);
    setCurrentLetterIndex((prev) => (prev - 1 + romanticLetters.length) % romanticLetters.length);
  };

  const handleSelectLetter = (index: number) => {
    if (index !== currentLetterIndex) {
      romanticSynth.playLightClick(150);
      setCurrentLetterIndex(index);
    }
  };

  // Keyboard navigation for letters
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevLetter();
      } else if (e.key === 'ArrowRight') {
        handleNextLetter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > 45;
    const isRightSwipe = distance < -45;

    if (isLeftSwipe) {
      handleNextLetter();
    } else if (isRightSwipe) {
      handlePrevLetter();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handlePromiseClick = (promise: LovePromise) => {
    romanticSynth.playLightClick(180);
    setSelectedPromiseId(promise.id);
  };

  return (
    <div
      className={`min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-20 relative z-20 ${
        theme === 'light' ? 'text-stone-900' : 'text-stone-100'
      }`}
    >
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Top Header Badge */}
        <div
          className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border text-xs sm:text-sm tracking-wide font-medium shadow-lg mb-4 max-w-full truncate ${
            theme === 'light'
              ? 'bg-white/90 border-pink-300 text-pink-700 shadow-pink-200/50'
              : 'bg-pink-950/50 border-pink-500/40 text-pink-200 shadow-pink-950/30'
          }`}
        >
          <BookOpen
            className={`w-4 h-4 shrink-0 ${theme === 'light' ? 'text-pink-600' : 'text-pink-400'}`}
          />
          <span className="truncate">Page 2 of 3 • Love Letters From My Heart</span>
        </div>

        {/* Title */}
        <h2
          className={`text-2xl sm:text-4xl md:text-5xl font-serif text-center font-bold tracking-tight bg-gradient-to-r bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight max-w-3xl ${
            theme === 'light'
              ? 'from-pink-600 via-rose-500 to-amber-600'
              : 'from-pink-100 via-rose-200 to-amber-300'
          }`}
        >
          {currentLetter.title}
        </h2>

        {/* Instruction Banner indicating Left/Right scrolling */}
        <div
          className={`inline-flex items-center gap-1.5 sm:gap-3 px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-full border text-xs sm:text-sm font-medium shadow-md mb-6 sm:mb-8 transition-colors max-w-full truncate ${
            theme === 'light'
              ? 'bg-pink-100/90 border-pink-300 text-pink-900 shadow-pink-200/40'
              : 'bg-pink-950/80 border-pink-500/40 text-pink-200 shadow-pink-950/40'
          }`}
        >
          <div className="flex items-center gap-1 text-amber-400 shrink-0">
            <ChevronLeft className="w-4 h-4 animate-pulse" />
            <ChevronRight className="w-4 h-4 animate-pulse" />
          </div>
          <span className="truncate">
            Swipe or use arrows to browse 5 love letters
          </span>
          <span className="text-pink-500 animate-bounce shrink-0">💖</span>
        </div>

        {/* Interactive Scrollable Love Letter Card with Responsive Navigation Buttons */}
        <div className="w-full max-w-3xl relative flex items-center justify-center mb-10 sm:mb-14">
          {/* Left Arrow Navigation Button (Desktop) */}
          <button
            onClick={handlePrevLetter}
            aria-label="Previous Love Letter"
            className={`hidden sm:flex absolute -left-5 z-30 p-3 rounded-full border shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 items-center justify-center ${
              theme === 'light'
                ? 'bg-white/95 border-pink-300 text-pink-700 hover:bg-pink-100 hover:border-amber-500 shadow-pink-200/80'
                : 'bg-[#22121b]/95 border-pink-500/50 text-pink-200 hover:bg-[#2c1723] hover:border-amber-400 shadow-pink-950/80'
            }`}
            title="Previous Love Letter"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow Navigation Button (Desktop) */}
          <button
            onClick={handleNextLetter}
            aria-label="Next Love Letter"
            className={`hidden sm:flex absolute -right-5 z-30 p-3 rounded-full border shadow-xl transition-all duration-300 hover:scale-110 active:scale-95 items-center justify-center ${
              theme === 'light'
                ? 'bg-white/95 border-pink-300 text-pink-700 hover:bg-pink-100 hover:border-amber-500 shadow-pink-200/80'
                : 'bg-[#22121b]/95 border-pink-500/50 text-pink-200 hover:bg-[#2c1723] hover:border-amber-400 shadow-pink-950/80'
            }`}
            title="Next Love Letter"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* The Love Letter Container */}
          <div
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className={`w-full relative rounded-2xl sm:rounded-3xl border p-5 sm:p-10 shadow-2xl transition-all duration-300 ${
              theme === 'light'
                ? 'bg-gradient-to-b from-white/95 via-[#fff8fa]/95 to-white/95 border-pink-300 shadow-pink-200/50'
                : 'bg-gradient-to-b from-[#24131d]/95 via-[#1c0e16]/95 to-[#24131d]/95 border-pink-500/40 shadow-pink-950/60'
            }`}
          >
            {/* Subtle Corner Accents */}
            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-pink-500/25 blur-md pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-amber-400/25 blur-md pointer-events-none" />

            {/* Top Bar with Tag & Indicator Dots + Mobile Arrows */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pink-500/30 pb-3 mb-5">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] sm:text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border ${
                    theme === 'light'
                      ? 'bg-pink-100 text-pink-800 border-pink-300'
                      : 'bg-pink-950/80 text-pink-200 border-pink-500/40'
                  }`}
                >
                  {currentLetter.tag}
                </span>
                <span
                  className={`text-xs ${
                    theme === 'light' ? 'text-stone-500 font-medium' : 'text-stone-400'
                  }`}
                >
                  {currentLetterIndex + 1}/{romanticLetters.length}
                </span>
              </div>

              {/* Mobile Arrows + Dots */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevLetter}
                  className="sm:hidden p-1 rounded-full border border-pink-500/30 bg-pink-950/40 text-pink-300"
                  aria-label="Previous letter"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Indicator Dots for quick jumping */}
                <div className="flex items-center gap-1.5">
                  {romanticLetters.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectLetter(idx)}
                      aria-label={`Go to Letter ${idx + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === currentLetterIndex
                          ? 'w-6 bg-gradient-to-r from-pink-500 to-amber-400 shadow-sm'
                          : theme === 'light'
                          ? 'w-2 bg-stone-300 hover:bg-pink-400'
                          : 'w-2 bg-stone-600 hover:bg-pink-400'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={handleNextLetter}
                  className="sm:hidden p-1 rounded-full border border-pink-500/30 bg-pink-950/40 text-pink-300"
                  aria-label="Next letter"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Letter Header */}
            <div className="flex items-center justify-between mb-6">
              <span
                className={`text-xs sm:text-sm font-serif tracking-widest uppercase ${
                  theme === 'light' ? 'text-amber-700 font-semibold' : 'text-amber-300'
                }`}
              >
                Dearest {data.recipientName},
              </span>
              <div className="flex items-center gap-1 text-pink-500">
                <Heart className="w-4 h-4 fill-pink-500 animate-pulse" />
                <Heart className="w-3 h-3 text-amber-400 fill-amber-400" />
              </div>
            </div>

            {/* Letter Paragraphs */}
            <div
              key={currentLetter.id}
              className={`space-y-4 sm:space-y-6 font-serif text-sm sm:text-base md:text-lg leading-relaxed font-normal animate-in fade-in duration-300 ${
                theme === 'light' ? 'text-stone-800' : 'text-stone-200/95'
              }`}
            >
              {currentLetter.content.split('\n\n').map((paragraph, index) => (
                <p
                  key={`para-${index}`}
                  className="first-letter:text-2xl sm:first-letter:text-3xl first-letter:font-bold first-letter:text-amber-500 first-letter:mr-1"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Letter Signature */}
            <div className="mt-8 pt-5 border-t border-pink-500/30 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span
                  className={`text-[11px] sm:text-xs uppercase tracking-wider block mb-0.5 ${
                    theme === 'light' ? 'text-stone-500' : 'text-stone-400'
                  }`}
                >
                  Forever & Always,
                </span>
                <span
                  className={`text-base sm:text-xl font-serif font-bold ${
                    theme === 'light' ? 'text-pink-600' : 'text-pink-200'
                  }`}
                >
                  {data.senderName}
                </span>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${
                  theme === 'light'
                    ? 'bg-pink-50 border-amber-500/50 text-amber-800'
                    : 'bg-pink-950/50 border-amber-400/40 text-amber-300'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{currentLetter.subtitle}</span>
              </div>
            </div>

            {/* Bottom Mobile Instruction Hint inside card */}
            <div className="mt-5 pt-3 border-t border-pink-500/20 text-center text-[11px] opacity-80">
              <span
                className={`${
                  theme === 'light' ? 'text-stone-500' : 'text-stone-400'
                }`}
              >
                💡 Swipe left/right on your screen to browse messages
              </span>
            </div>
          </div>
        </div>

        {/* 3 Sacred Promises Section */}
        <div className="w-full max-w-3xl mb-14">
          <div className="text-center mb-6">
            <h3
              className={`text-sm uppercase tracking-widest font-semibold ${
                theme === 'light' ? 'text-amber-700' : 'text-amber-300'
              }`}
            >
              Three Promises I Hold Sacred
            </h3>
            <p
              className={`text-xs mt-1 ${
                theme === 'light' ? 'text-stone-600' : 'text-stone-400'
              }`}
            >
              Tap any promise to feel its heartbeat
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {data.promises.map((promise) => {
              const isSelected = selectedPromiseId === promise.id;
              return (
                <div
                  key={promise.id}
                  onClick={() => handlePromiseClick(promise)}
                  className={`cursor-pointer rounded-2xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? theme === 'light'
                        ? 'bg-pink-100/90 border-amber-500 shadow-lg shadow-pink-200/50 -translate-y-1'
                        : 'bg-gradient-to-b from-pink-950/80 to-[#1f1019] border-amber-400 shadow-lg shadow-pink-950/50 -translate-y-1'
                      : theme === 'light'
                      ? 'bg-white/90 border-pink-300 hover:border-amber-500 hover:bg-pink-50/60'
                      : 'bg-[#1c0f17]/90 border-pink-900/50 hover:border-amber-400/50 hover:bg-[#24131d]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-pink-950/60 text-pink-200 border border-amber-400/40">
                        {promise.tag}
                      </span>
                      <Shield
                        className={`w-4 h-4 ${
                          isSelected ? 'text-amber-500' : 'text-pink-400'
                        }`}
                      />
                    </div>
                    <h4
                      className={`text-base font-serif font-bold mb-2 ${
                        theme === 'light' ? 'text-stone-900' : 'text-stone-100'
                      }`}
                    >
                      {promise.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm leading-relaxed ${
                        theme === 'light' ? 'text-stone-600' : 'text-stone-300/85'
                      }`}
                    >
                      {promise.text}
                    </p>
                  </div>
                  {isSelected && (
                    <div className="mt-4 pt-3 border-t border-pink-500/30 flex items-center gap-1.5 text-xs text-amber-300 font-medium animate-in fade-in">
                      <Heart className="w-3.5 h-3.5 fill-amber-300" />
                      <span>Sealed with love</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-md gap-3 sm:gap-4">
          <button
            onClick={() => {
              romanticSynth.playLightClick(80);
              onPrevPage();
            }}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-medium text-sm transition-colors border ${
              theme === 'light'
                ? 'bg-white hover:bg-pink-50 text-stone-800 border-pink-300 shadow-sm'
                : 'bg-[#1c0f17]/80 hover:bg-[#281521] text-pink-200 hover:text-white border-pink-800/60'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Intro</span>
          </button>

          <button
            onClick={() => {
              romanticSynth.playLightClick(200);
              onNextPage();
            }}
            className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 font-bold text-base shadow-xl shadow-pink-500/40 hover:shadow-pink-500/60 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <span>Bby 🥺 tell me how you feel</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <p
          className={`text-xs mt-3 font-light ${
            theme === 'light' ? 'text-stone-500' : 'text-stone-400'
          }`}
        >
          Page 2 of 3 • Deep Affection & Promises
        </p>
      </div>
    </div>
  );
};

