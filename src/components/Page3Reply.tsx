import React, { useState } from 'react';
import { Heart, Send, Sparkles, CheckCircle2, ArrowLeft, RefreshCw, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { LoveMessageData, HonestReplyState, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';
import { createWhatsAppReplyUrl } from '../utils/mediaUtils';

interface Page3ReplyProps {
  data: LoveMessageData;
  replyState: HonestReplyState;
  onSubmitReply: (newReply: HonestReplyState) => void;
  onPrevPage: () => void;
  onRestart: () => void;
  theme?: ThemeMode;
}

const HONEST_REPLY_OPTIONS = [
  {
    id: 'soulmate-yes',
    title: 'My Heart Beats for You Too ❤️',
    subtitle: 'I feel the exact same warmth. You mean the world to me.',
    color: 'border-rose-500/50 hover:border-rose-400 bg-rose-950/30',
  },
  {
    id: 'sweet-smile',
    title: 'You Just Made My Whole Week ✨',
    subtitle: 'I am smiling so hard right now. Let us talk about everything.',
    color: 'border-pink-500/50 hover:border-pink-400 bg-pink-950/30',
  },
  {
    id: 'let-us-see',
    title: 'I Value You Deeply & Want to See Where This Goes 🌸',
    subtitle: 'My heart is open, honest, and excited to spend more time together.',
    color: 'border-amber-500/50 hover:border-amber-400 bg-amber-950/30',
  },
];

export const Page3Reply: React.FC<Page3ReplyProps> = ({
  data,
  replyState,
  onSubmitReply,
  onPrevPage,
  onRestart,
  theme = 'dark',
}) => {
  const activeOptions = (data.replyOptions && data.replyOptions.length > 0)
    ? data.replyOptions.map((opt, i) => ({
        id: `opt-${i}`,
        title: opt,
        subtitle: 'Custom heart resonance',
      }))
    : HONEST_REPLY_OPTIONS;

  const [selectedOption, setSelectedOption] = useState<string>(
    replyState.selectedOption || activeOptions[0].title
  );
  const [customMessage, setCustomMessage] = useState<string>(replyState.customMessage || '');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(replyState.hasSubmitted);

  const triggerRomanticConfetti = () => {
    // Elegant rose & pink love hearts confetti
    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors: ['#ec4899', '#f43f5e', '#f59e0b', '#fbbf24', '#fcd34d'],
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors: ['#ec4899', '#f43f5e', '#f59e0b', '#fbbf24', '#fcd34d'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    romanticSynth.playCelebrationFanfare();
    triggerRomanticConfetti();

    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    const submittedState: HonestReplyState = {
      selectedOption,
      customMessage,
      timestamp,
      hasSubmitted: true,
    };
    setIsSubmitted(true);
    onSubmitReply(submittedState);

    // Auto-open WhatsApp with formatted reply directed to WhatsApp number
    const waUrl = createWhatsAppReplyUrl(
      data.whatsappNumber || '08024496408',
      selectedOption,
      customMessage,
      data.senderName,
      data.recipientName
    );
    try {
      window.open(waUrl, '_blank');
    } catch (err) {
      console.warn('WhatsApp window popup prevented:', err);
    }
  };

  const handleEditReply = () => {
    romanticSynth.playLightClick(100);
    setIsSubmitted(false);
  };

  return (
    <div className={`min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 pt-24 sm:pt-28 pb-20 relative z-20 ${
      theme === 'light' ? 'text-stone-900' : 'text-stone-100'
    }`}>
      <div className="w-full max-w-3xl mx-auto flex flex-col items-center">
        {/* Top Header Badge */}
        <div className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border text-xs sm:text-sm tracking-wide font-medium shadow-lg mb-6 max-w-full truncate ${
          theme === 'light'
            ? 'bg-white/90 border-pink-300 text-pink-700 shadow-pink-200/50'
            : 'bg-pink-950/50 border-pink-500/40 text-pink-200 shadow-pink-950/30'
        }`}>
          <Heart className={`w-4 h-4 animate-pulse shrink-0 ${theme === 'light' ? 'text-pink-600 fill-pink-600' : 'text-pink-400 fill-pink-400'}`} />
          <span className="truncate">Page 3 of 3 • Her Honest Reply</span>
        </div>

        {/* Title */}
        <h2 className={`text-2xl sm:text-4xl md:text-5xl font-serif text-center font-bold tracking-tight bg-gradient-to-r bg-clip-text text-transparent mb-3 leading-tight ${
          theme === 'light'
            ? 'from-pink-600 via-rose-500 to-amber-600'
            : 'from-pink-100 via-rose-200 to-amber-300'
        }`}>
          {data.replyPromptTitle}
        </h2>
        <p className={`text-sm sm:text-lg text-center max-w-xl font-light mb-8 sm:mb-10 leading-relaxed ${
          theme === 'light' ? 'text-stone-700' : 'text-stone-300/85'
        }`}>
          {data.replyPromptSubtitle}
        </p>

        {!isSubmitted ? (
          /* Honest Reply Selection Form */
          <form
            onSubmit={handleFormSubmit}
            className={`w-full rounded-2xl sm:rounded-3xl p-5 sm:p-10 shadow-2xl space-y-6 sm:space-y-8 border ${
              theme === 'light'
                ? 'bg-gradient-to-b from-white/95 via-[#fff9fb]/95 to-white/95 border-pink-300 shadow-pink-200/60'
                : 'bg-gradient-to-b from-[#24131d]/95 via-[#1c0e16]/95 to-[#24131d]/95 border-pink-500/40 shadow-pink-950/60'
            }`}
          >
            {/* Choose an Honest Feeling */}
            <div className="space-y-3">
              <label className={`block text-xs sm:text-sm font-semibold uppercase tracking-wider ${
                theme === 'light' ? 'text-amber-700' : 'text-amber-300'
              }`}>
                1. Choose what resonates most with your heart:
              </label>
              <div className="grid grid-cols-1 gap-3">
                {activeOptions.map((opt) => {
                  const isSelected = selectedOption === opt.title;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => {
                        romanticSynth.playLightClick(150);
                        setSelectedOption(opt.title);
                      }}
                      className={`cursor-pointer rounded-2xl p-3.5 sm:p-4 border transition-all duration-200 flex items-start gap-3.5 min-h-[52px] ${
                        isSelected
                          ? theme === 'light'
                            ? 'bg-pink-100/90 border-amber-500 shadow-md shadow-pink-200/50'
                            : 'bg-gradient-to-r from-pink-950/80 to-[#1f1019] border-amber-400 shadow-md shadow-pink-950/50'
                          : theme === 'light'
                          ? 'bg-white/80 border-pink-200 hover:border-amber-500 hover:bg-pink-50/70'
                          : 'bg-[#1c0f17]/90 border-pink-900/50 hover:border-amber-400/50'
                      }`}
                    >
                      <div
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-gradient-to-r from-pink-500 to-amber-400 border-pink-400 text-stone-950 font-bold'
                            : theme === 'light' ? 'border-stone-300 bg-white' : 'border-stone-600'
                        }`}
                      >
                        {isSelected && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className={`text-xs sm:text-base font-semibold ${
                          theme === 'light' ? 'text-stone-900' : 'text-stone-100'
                        }`}>
                          {opt.title}
                        </h4>
                        <p className={`text-xs sm:text-sm mt-0.5 ${
                          theme === 'light' ? 'text-stone-600' : 'text-stone-300/80'
                        }`}>
                          {opt.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Optional Custom Note */}
            <div className="space-y-2">
              <label className={`block text-xs sm:text-sm font-semibold uppercase tracking-wider ${
                theme === 'light' ? 'text-amber-700' : 'text-amber-300'
              }`}>
                2. Write a personal note to {data.senderName} (Optional):
              </label>
              <textarea
                rows={4}
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder={`Dear ${data.senderName}, here is what my heart honestly wants to tell you...`}
                className={`w-full px-3.5 py-3 rounded-2xl border text-xs sm:text-sm focus:outline-none font-serif leading-relaxed ${
                  theme === 'light'
                    ? 'bg-white border-pink-300 text-stone-900 focus:border-amber-500 placeholder-stone-400 shadow-sm'
                    : 'bg-[#140b11]/90 border-pink-800/60 text-stone-100 focus:border-amber-400 placeholder-stone-500'
                }`}
              />
            </div>

            {/* Submit & Back */}
            <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => {
                  romanticSynth.playLightClick(80);
                  onPrevPage();
                }}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-medium text-xs sm:text-sm transition-colors border min-h-[44px] ${
                  theme === 'light'
                    ? 'bg-white hover:bg-pink-50 text-stone-800 border-pink-300 shadow-sm'
                    : 'bg-[#1c0f17]/80 hover:bg-[#281521] text-pink-200 hover:text-white border-pink-800/60'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Message</span>
              </button>

              <button
                type="submit"
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 font-bold text-sm sm:text-base shadow-xl shadow-pink-500/40 hover:shadow-pink-500/60 transition-all duration-300 hover:scale-105 active:scale-95 min-h-[44px]"
              >
                <Heart className="w-4 h-4 fill-stone-950" />
                <span>Send Honest Reply</span>
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>
        ) : (
          /* Submitted Honest Reply Showcase Card */
          <div className={`w-full rounded-2xl sm:rounded-3xl p-5 sm:p-12 shadow-2xl animate-in fade-in duration-300 border ${
            theme === 'light'
              ? 'bg-gradient-to-b from-white/95 via-[#fff9fb]/95 to-white/95 border-pink-300 shadow-pink-200/60'
              : 'bg-gradient-to-b from-[#24131d]/95 via-[#1c0e16]/95 to-[#24131d]/95 border-pink-500/40 shadow-pink-950/60'
          }`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pink-500/30 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 text-stone-950 fill-stone-950 font-bold" />
                </div>
                <div>
                  <span className={`text-xs uppercase tracking-wider font-semibold block ${
                    theme === 'light' ? 'text-amber-700' : 'text-amber-300'
                  }`}>
                    Reply Received From {data.recipientName}
                  </span>
                  {replyState.timestamp && (
                    <span className={`text-[11px] ${theme === 'light' ? 'text-stone-500' : 'text-stone-400'}`}>
                      Delivered at {replyState.timestamp}
                    </span>
                  )}
                </div>
              </div>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold ${
                theme === 'light'
                  ? 'bg-pink-100 border-amber-500/40 text-amber-800'
                  : 'bg-pink-950/50 border-amber-400/40 text-amber-300'
              }`}>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Eternal Resonance</span>
              </span>
            </div>

            <div className="space-y-4 sm:space-y-6 mb-8">
              {/* WhatsApp Direct Link Callout Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-[#0d2218] border border-emerald-500/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-emerald-100 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-400 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-emerald-300">
                      Directed to WhatsApp 💬
                    </h4>
                    <p className="text-xs text-emerald-200/90 font-light">
                      Target Number: <span className="font-mono font-semibold text-amber-300">{data.whatsappNumber || '08024496408'}</span>
                    </p>
                  </div>
                </div>
                <a
                  href={createWhatsAppReplyUrl(
                    data.whatsappNumber || '08024496408',
                    selectedOption,
                    customMessage,
                    data.senderName,
                    data.recipientName
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => romanticSynth.playCelebrationFanfare()}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-400 hover:to-green-400 text-stone-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/50 hover:scale-105 active:scale-95 transition-all shrink-0"
                >
                  <MessageCircle className="w-4 h-4 fill-stone-950" />
                  <span>Send / Resend to WhatsApp 💬</span>
                </a>
              </div>

              <div className={`p-4 sm:p-5 rounded-2xl border ${
                theme === 'light'
                  ? 'bg-white border-pink-200 shadow-sm'
                  : 'bg-[#140b11]/90 border-pink-500/40'
              }`}>
                <span className={`text-[11px] uppercase tracking-wider block mb-1 ${
                  theme === 'light' ? 'text-stone-500' : 'text-stone-400'
                }`}>
                  Selected Heart Resonance:
                </span>
                <h3 className={`text-lg sm:text-2xl font-serif font-bold ${
                  theme === 'light' ? 'text-pink-600' : 'text-pink-200'
                }`}>
                  {selectedOption}
                </h3>
              </div>

              {customMessage ? (
                <div className={`p-4 sm:p-5 rounded-2xl border ${
                  theme === 'light'
                    ? 'bg-white border-pink-300 shadow-sm'
                    : 'bg-[#140b11]/90 border-pink-800/60'
                }`}>
                  <span className={`text-[11px] uppercase tracking-wider block mb-2 ${
                    theme === 'light' ? 'text-stone-500' : 'text-stone-400'
                  }`}>
                    Her Personal Note to {data.senderName}:
                  </span>
                  <p className={`font-serif text-base sm:text-lg leading-relaxed italic ${
                    theme === 'light' ? 'text-stone-800' : 'text-stone-200'
                  }`}>
                    "{customMessage}"
                  </p>
                </div>
              ) : (
                <p className={`text-xs sm:text-sm italic ${theme === 'light' ? 'text-stone-600' : 'text-stone-400'}`}>
                  No additional personal note added—the chosen resonance speaks volumes!
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-pink-500/30">
              <button
                onClick={handleEditReply}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
                  theme === 'light'
                    ? 'bg-white hover:bg-pink-50 text-stone-800 border-pink-300 shadow-sm'
                    : 'bg-[#1c0f17]/80 hover:bg-[#281521] text-pink-200 border-pink-800/60'
                }`}
              >
                <span>Edit Reply</span>
              </button>

              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    romanticSynth.playLightClick(200);
                    triggerRomanticConfetti();
                  }}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
                    theme === 'light'
                      ? 'bg-pink-100 hover:bg-pink-200 text-pink-900 border-amber-500/40 shadow-sm'
                      : 'bg-pink-950/60 hover:bg-pink-900/60 text-pink-200 border-amber-400/40'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Celebrate Love</span>
                </button>
                <button
                  onClick={() => {
                    romanticSynth.playLightClick(100);
                    onRestart();
                  }}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
                    theme === 'light'
                      ? 'bg-white hover:bg-pink-50 text-stone-800 border-pink-300 shadow-sm'
                      : 'bg-[#1c0f17]/80 hover:bg-[#281521] text-pink-200 border-pink-800/60'
                  }`}
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Start From Page 1</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <p className={`text-xs mt-6 font-light ${theme === 'light' ? 'text-stone-500' : 'text-stone-400'}`}>
          Page 3 of 3 • Honest Reply & Eternal Resonance
        </p>
      </div>
    </div>
  );
};
