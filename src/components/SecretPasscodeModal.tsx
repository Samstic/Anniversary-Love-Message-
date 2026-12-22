import React, { useState } from 'react';
import { Lock, Unlock, Key, X, Heart, AlertCircle, Sparkles } from 'lucide-react';
import { romanticSynth } from '../utils/romanticAudio';
import { ThemeMode } from '../types';

interface SecretPasscodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlock?: () => void;
  onUnlockSuccess?: () => void;
  currentPasscode?: string;
  correctPasscode?: string;
  theme?: ThemeMode;
}

export const SecretPasscodeModal: React.FC<SecretPasscodeModalProps> = ({
  isOpen,
  onClose,
  onUnlock,
  onUnlockSuccess,
  currentPasscode,
  correctPasscode = 'love123',
  theme = 'dark',
}) => {
  const [enteredCode, setEnteredCode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  if (!isOpen) return null;

  const effectivePasscode = currentPasscode || correctPasscode || 'love123';
  const handleUnlock = onUnlockSuccess || onUnlock || (() => {});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (enteredCode.trim().toLowerCase() === effectivePasscode.trim().toLowerCase()) {
      romanticSynth.playCelebrationFanfare();
      handleUnlock();
      setEnteredCode('');
      onClose();
    } else {
      romanticSynth.playLightClick(300);
      setErrorMsg('Incorrect secret passcode. Try again!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`w-full max-w-md rounded-3xl p-6 sm:p-8 border shadow-2xl relative flex flex-col items-center text-center ${
          theme === 'light'
            ? 'bg-white border-pink-300 text-stone-900 shadow-pink-200/80'
            : 'bg-[#1e0f18] border-pink-500/40 text-stone-100 shadow-pink-950/90'
        }`}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-stone-400 hover:text-stone-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Lock Icon Header */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-amber-400 flex items-center justify-center text-stone-950 shadow-lg mb-4">
          <Lock className="w-6 h-6" />
        </div>

        <h3 className="font-serif font-bold text-xl sm:text-2xl mb-1 text-amber-300">
          Creator Edit Studio Lock
        </h3>

        <p className="text-xs sm:text-sm text-stone-300/90 mb-6 leading-relaxed max-w-xs">
          This section is hidden to keep your romantic message pristine. Enter the secret passcode to unlock Creator Mode.
        </p>

        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <div className="relative">
            <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400" />
            <input
              type="password"
              autoFocus
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value)}
              placeholder="Enter secret passcode..."
              className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm font-medium focus:outline-none ${
                theme === 'light'
                  ? 'bg-pink-50/50 border-pink-300 text-stone-900 focus:border-amber-500'
                  : 'bg-[#12080f] border-pink-500/40 text-stone-100 focus:border-amber-400'
              }`}
            />
          </div>

          {errorMsg && (
            <div className="p-2.5 rounded-xl bg-rose-950/60 border border-rose-500/50 text-rose-200 text-xs flex items-center justify-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-pink-500 via-rose-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 font-bold text-sm shadow-xl shadow-pink-500/30 transition-all hover:scale-[1.02] active:scale-98 flex items-center justify-center gap-2"
          >
            <Unlock className="w-4 h-4" />
            <span>Unlock Creator Studio</span>
          </button>
        </form>

        <div className="mt-5 pt-3 border-t border-pink-500/20 w-full flex items-center justify-between text-[11px] text-stone-400">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="text-amber-400 hover:underline flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            <span>{showHint ? 'Hide Hint' : 'Need Hint?'}</span>
          </button>

          <span>Secret Passcode Protected</span>
        </div>

        {showHint && (
          <div className="mt-2 p-2 rounded-lg bg-black/40 text-[11px] text-amber-300 border border-amber-500/30">
            Hint: Default passcode is <code className="font-bold text-white px-1 bg-pink-900/60 rounded">{effectivePasscode}</code> (Changeable in Edit Studio)
          </div>
        )}
      </div>
    </div>
  );
};
