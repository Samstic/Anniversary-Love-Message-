import React, { useState } from 'react';
import { Sparkles, Heart, Music, Edit3, ArrowRight, Check, Smile, Star, Flame } from 'lucide-react';
import { LoveMessageData, MemoryCard, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';
import { FloatingLoveFrames } from './FloatingLoveFrames';

interface Page1IntroProps {
  data: LoveMessageData;
  onUpdateData: (newData: Partial<LoveMessageData>) => void;
  onNextPage: () => void;
  theme?: ThemeMode;
  isEditMode?: boolean;
  onOpenEditStudio?: () => void;
}

export const Page1Intro: React.FC<Page1IntroProps> = ({
  data,
  onUpdateData,
  onNextPage,
  theme = 'dark',
  isEditMode = false,
  onOpenEditStudio,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editRecipient, setEditRecipient] = useState(data.recipientName);
  const [editSender, setEditSender] = useState(data.senderName);
  const [editIntroTitle, setEditIntroTitle] = useState(data.introTitle);
  const [editIntroSubtitle, setEditIntroSubtitle] = useState(data.introSubtitle);

  const getMemoryIcon = (iconName: MemoryCard['icon']) => {
    switch (iconName) {
      case 'sparkles':
        return <Sparkles className="w-5 h-5 text-rose-300" />;
      case 'heart':
        return <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />;
      case 'smile':
        return <Smile className="w-5 h-5 text-amber-300" />;
      case 'star':
        return <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />;
      case 'flame':
        return <Flame className="w-5 h-5 text-red-400" />;
      case 'music':
      default:
        return <Music className="w-5 h-5 text-pink-300" />;
    }
  };

  const handleSaveEdit = () => {
    onUpdateData({
      recipientName: editRecipient,
      senderName: editSender,
      introTitle: editIntroTitle,
      introSubtitle: editIntroSubtitle,
    });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-3 sm:px-6 pt-16 sm:pt-28 pb-12 sm:pb-20 text-stone-100 relative z-20">
      {/* Floating Video, Photo & Love Text Frames */}
      <FloatingLoveFrames theme={theme} isEditMode={isEditMode} onOpenEditStudio={onOpenEditStudio} />

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        {/* Top greeting badge */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-pink-950/60 border border-pink-500/40 text-pink-200 text-[11px] sm:text-sm tracking-wide font-medium shadow-lg shadow-pink-950/30 mb-3 sm:mb-6 max-w-full truncate">
          <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-pink-400 fill-pink-400 animate-pulse shrink-0" />
          <span className="truncate">For {data.recipientName} • From {data.senderName}</span>
          {isEditMode && (
            <button
              onClick={() => {
                romanticSynth.playLightClick(100);
                if (onOpenEditStudio) onOpenEditStudio();
                else setIsEditing(!isEditing);
              }}
              className="ml-1 text-stone-400 hover:text-amber-300 transition-colors p-0.5"
              title="Edit Names & Introduction"
            >
              <Edit3 className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </button>
          )}
        </div>

        {/* Editing Modal/Panel for quick customization */}
        {isEditing && (
          <div className="w-full max-w-xl bg-[#1c1118]/95 backdrop-blur-xl border border-pink-500/50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-2xl animate-in fade-in duration-200">
            <h3 className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-amber-300 mb-3 sm:mb-4">
              Personalize Introduction
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div>
                <label className="block text-xs text-stone-400 mb-1">To (Recipient Name)</label>
                <input
                  type="text"
                  value={editRecipient}
                  onChange={(e) => setEditRecipient(e.target.value)}
                  className="w-full px-3 py-1.5 sm:py-2 rounded-lg bg-[#140b11] border border-pink-800/60 text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-stone-400 mb-1">From (Sender Name)</label>
                <input
                  type="text"
                  value={editSender}
                  onChange={(e) => setEditSender(e.target.value)}
                  className="w-full px-3 py-1.5 sm:py-2 rounded-lg bg-[#140b11] border border-pink-800/60 text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
            <div className="space-y-3 mb-4">
              <div>
                <label className="block text-xs text-stone-400 mb-1">Main Title</label>
                <input
                  type="text"
                  value={editIntroTitle}
                  onChange={(e) => setEditIntroTitle(e.target.value)}
                  className="w-full px-3 py-1.5 sm:py-2 rounded-lg bg-[#140b11] border border-pink-800/60 text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs text-stone-400 mb-1">Subtitle / Romantic Tagline</label>
                <textarea
                  rows={2}
                  value={editIntroSubtitle}
                  onChange={(e) => setEditIntroSubtitle(e.target.value)}
                  className="w-full px-3 py-1.5 sm:py-2 rounded-lg bg-[#140b11] border border-pink-800/60 text-stone-100 text-xs sm:text-sm focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsEditing(false)}
                className="px-3 py-1 text-xs text-stone-400 hover:text-stone-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-pink-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 rounded-lg text-xs font-semibold shadow-md shadow-pink-500/30 transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Hero Headline */}
        <h1
          className={`text-2xl sm:text-5xl md:text-6xl font-serif text-center font-bold tracking-tight bg-gradient-to-r bg-clip-text text-transparent mb-2 sm:mb-4 leading-snug sm:leading-tight px-2 ${
            theme === 'light'
              ? 'from-pink-600 via-rose-500 to-amber-600'
              : 'from-pink-200 via-rose-300 to-amber-300'
          }`}
        >
          {data.introTitle}
        </h1>
        <p
          className={`text-xs sm:text-lg md:text-xl text-center max-w-2xl font-light leading-relaxed mb-6 sm:mb-12 px-2 ${
            theme === 'light' ? 'text-stone-700' : 'text-stone-300/90'
          }`}
        >
          {data.introSubtitle}
        </p>

        {/* 3 First Impression Memory & Chemistry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 w-full mb-6 sm:mb-12">
          {data.memories.map((mem) => (
            <div
              key={mem.id}
              className={`group relative rounded-xl sm:rounded-2xl border p-4 sm:p-6 transition-all duration-300 hover:-translate-y-1 shadow-xl cursor-pointer ${
                theme === 'light'
                  ? 'bg-gradient-to-b from-white/95 to-pink-50/90 border-pink-300/80 hover:border-amber-500 shadow-pink-200/40'
                  : 'bg-gradient-to-b from-[#21111a]/90 to-[#180c14]/95 border-pink-500/30 hover:border-amber-400/60 shadow-pink-950/40'
              }`}
              onClick={() => romanticSynth.playLightClick(150)}
            >
              <div
                className={`absolute top-3 right-3 sm:top-4 sm:right-4 w-7 h-7 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center group-hover:scale-110 transition-transform shadow-md ${
                  theme === 'light'
                    ? 'bg-pink-100/90 border-amber-500/40'
                    : 'bg-pink-950/60 border-amber-400/40'
                }`}
              >
                {getMemoryIcon(mem.icon)}
              </div>
              <span
                className={`text-[10px] sm:text-xs uppercase tracking-wider font-semibold mb-1 sm:mb-2 block ${
                  theme === 'light' ? 'text-amber-700' : 'text-amber-300'
                }`}
              >
                {mem.dateOrMoment}
              </span>
              <h3
                className={`text-sm sm:text-lg font-serif font-bold mb-1 sm:mb-2 transition-colors pr-6 sm:pr-8 ${
                  theme === 'light'
                    ? 'text-stone-900 group-hover:text-pink-600'
                    : 'text-pink-100 group-hover:text-amber-200'
                }`}
              >
                {mem.title}
              </h3>
              <p
                className={`text-[11px] sm:text-sm leading-relaxed ${
                  theme === 'light' ? 'text-stone-600' : 'text-stone-300/85'
                }`}
              >
                {mem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Continue Button to Page 2 */}
        <button
          onClick={() => {
            romanticSynth.playLightClick(200);
            onNextPage();
          }}
          className="group relative inline-flex items-center justify-center gap-2 sm:gap-3 px-5 sm:px-8 py-2.5 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 font-bold text-sm sm:text-lg shadow-2xl shadow-pink-500/40 hover:shadow-pink-500/60 transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto max-w-xs"
        >
          <span>{data.introButtonText || 'Continue to My Heart'}</span>
          <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        <p className="text-[10px] sm:text-xs text-stone-400 mt-2.5 font-light">
          Page 1 of 3 • First Impression & Introduction
        </p>
      </div>
    </div>
  );
};
