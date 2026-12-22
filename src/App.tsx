import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sun, Moon, Edit3, Lock, Check } from 'lucide-react';
import { PageId, LoveMessageData, HonestReplyState, ThemeMode } from './types';
import { INITIAL_LOVE_DATA } from './data/defaultLoveData';
import { romanticSynth } from './utils/romanticAudio';
import { DynamicIsland } from './components/DynamicIsland';
import { FloatingLoves } from './components/FloatingLoves';
import { Page1Intro } from './components/Page1Intro';
import { Page2Message } from './components/Page2Message';
import { Page3Reply } from './components/Page3Reply';
import { EditStudioModal } from './components/EditStudioModal';
import { SecretPasscodeModal } from './components/SecretPasscodeModal';
import { FloatingItem, DEFAULT_FLOATING_ITEMS } from './components/FloatingLoveFrames';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('intro');
  const [loveData, setLoveData] = useState<LoveMessageData>(() => {
    const saved = localStorage.getItem('romantic_love_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_LOVE_DATA, ...parsed };
      } catch (e) {
        return INITIAL_LOVE_DATA;
      }
    }
    return INITIAL_LOVE_DATA;
  });
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [showEditStudio, setShowEditStudio] = useState<boolean>(false);
  const [showPasscodeModal, setShowPasscodeModal] = useState<boolean>(false);

  // Floating items state
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>(() => {
    const saved = localStorage.getItem('romantic_floating_items');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_FLOATING_ITEMS;
      }
    }
    return DEFAULT_FLOATING_ITEMS;
  });

  const [replyState, setReplyState] = useState<HonestReplyState>({
    selectedOption: '',
    customMessage: '',
    timestamp: null,
    hasSubmitted: false,
  });

  // Audio Playback state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Handle romantic background audio soundtrack toggle
  const handleTogglePlay = () => {
    const playing = romanticSynth.toggle(loveData.musicUrl);
    setIsPlaying(playing);
  };

  const handleUpdateLoveData = (newData: Partial<LoveMessageData>) => {
    setLoveData((prev) => {
      const updated = { ...prev, ...newData };
      if (newData.musicUrl) {
        romanticSynth.setMusicUrl(newData.musicUrl);
      }
      try {
        localStorage.setItem('romantic_love_data', JSON.stringify(updated));
      } catch (e) {
        // LocalStorage quota protection
      }
      return updated;
    });
  };

  const handleRequestEditStudio = () => {
    romanticSynth.playLightClick(150);
    setShowPasscodeModal(true);
  };

  const handleSelectPage = (page: PageId) => {
    romanticSynth.playHeartbeatChime(1.05);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Scroll to top automatically when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  return (
    <div
      className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-500 font-sans selection:bg-pink-500 selection:text-white ${
        theme === 'light' ? 'bg-[#fff5f8] text-stone-900' : 'bg-[#120a0f] text-stone-100'
      }`}
    >
      {/* Creator Edit Mode Banner when Edit Mode is active */}
      {isEditMode && (
        <div className="fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-pink-600 via-amber-500 to-pink-600 text-stone-950 py-1.5 px-4 text-xs font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <Edit3 className="w-3.5 h-3.5" />
            <span>Creator Edit Mode Active (Hidden from her view)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRequestEditStudio}
              className="px-3 py-0.5 rounded-full bg-stone-950 text-amber-300 text-[11px] font-bold hover:bg-stone-900 transition-colors"
            >
              Open Edit Studio
            </button>
            <button
              onClick={() => {
                romanticSynth.playLightClick(100);
                setIsEditMode(false);
              }}
              className="px-2.5 py-0.5 rounded-full bg-stone-900/80 text-white text-[11px] hover:bg-stone-950 transition-colors"
            >
              Exit Edit Mode
            </button>
          </div>
        </div>
      )}

      {/* Romantic Luxury Pink & Gold Atmospheric Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {/* Subtle radial pink & champagne gold atmospheric lights with gentle pulse */}
        <div
          className={`absolute top-[-10%] left-[20%] w-[500px] h-[500px] rounded-full blur-[150px] animate-pulse duration-7000 transition-opacity ${
            theme === 'light' ? 'bg-pink-300/35' : 'bg-pink-500/18'
          }`}
        />
        <div
          className={`absolute bottom-[-15%] right-[15%] w-[600px] h-[600px] rounded-full blur-[160px] animate-pulse duration-5000 transition-opacity ${
            theme === 'light' ? 'bg-rose-300/30' : 'bg-rose-500/16'
          }`}
        />
        <div
          className={`absolute top-[45%] right-[35%] w-[450px] h-[450px] rounded-full blur-[140px] animate-pulse duration-10000 transition-opacity ${
            theme === 'light' ? 'bg-amber-300/30' : 'bg-amber-400/14'
          }`}
        />
        {/* Subtle minimalist gradient overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-b transition-colors duration-500 ${
            theme === 'light'
              ? 'from-transparent via-[#fff8fa]/40 to-[#fff0f5]'
              : 'from-transparent via-[#140b11]/70 to-[#0d070a]'
          }`}
        />
      </div>

      {/* Floating Loves (Hearts & Sparkles floating up from bottom + Automatic background stars/bursts + Touch Bursts) */}
      <FloatingLoves density="romantic" interactive={true} theme={theme} />

      {/* Secret Passcode Protection Modal */}
      <SecretPasscodeModal
        isOpen={showPasscodeModal}
        onClose={() => setShowPasscodeModal(false)}
        correctPasscode={loveData.passcode || 'love123'}
        onUnlockSuccess={() => {
          setIsEditMode(true);
          setShowEditStudio(true);
        }}
        theme={theme}
      />

      {/* Edit Studio Modal */}
      <EditStudioModal
        isOpen={showEditStudio}
        onClose={() => setShowEditStudio(false)}
        data={loveData}
        onUpdateData={handleUpdateLoveData}
        floatingItems={floatingItems}
        onUpdateFloatingItems={(newItems) => {
          setFloatingItems(newItems);
          try {
            localStorage.setItem('romantic_floating_items', JSON.stringify(newItems));
          } catch (e) {}
        }}
        theme={theme}
      />


      {/* Floating Theme Mode Switcher in Bottom-Right corner for quick 1-tap theme toggling */}
      <div className="fixed bottom-3 right-3 z-50">
        <button
          onClick={() => {
            romanticSynth.playLightClick(150);
            toggleTheme();
          }}
          className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-full backdrop-blur-md border shadow-lg transition-all active:scale-95 min-h-[40px] ${
            theme === 'light'
              ? 'bg-white/95 border-pink-300 text-stone-800 hover:border-pink-400 shadow-pink-300/30'
              : 'bg-pink-950/90 border-pink-500/40 text-pink-200 hover:border-pink-400 shadow-pink-950/60'
          }`}
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? (
            <>
              <Moon className="w-4 h-4 text-pink-600" />
              <span className="text-xs font-semibold hidden sm:inline">Dark</span>
            </>
          ) : (
            <>
              <Sun className="w-4 h-4 text-amber-300" />
              <span className="text-xs font-semibold hidden sm:inline">Light</span>
            </>
          )}
        </button>
      </div>

      {/* Sleek Dynamic Island at Top Center */}
      <DynamicIsland
        currentPage={currentPage}
        onSelectPage={handleSelectPage}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
        musicTitle={loveData.musicTitle}
        theme={theme}
        onToggleTheme={toggleTheme}
        isEditMode={isEditMode}
        onToggleEditMode={handleRequestEditStudio}
        onOpenEditStudio={handleRequestEditStudio}
      />

      {/* Main Content Area with Smooth Motion Page Transitions */}
      <main className="relative z-20 w-full min-h-screen">
        <AnimatePresence mode="wait">
          {currentPage === 'intro' && (
            <motion.div
              key="page-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Page1Intro
                data={loveData}
                onUpdateData={handleUpdateLoveData}
                onNextPage={() => handleSelectPage('message')}
                theme={theme}
                isEditMode={isEditMode}
                onOpenEditStudio={handleRequestEditStudio}
              />
            </motion.div>
          )}

          {currentPage === 'message' && (
            <motion.div
              key="page-message"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Page2Message
                data={loveData}
                onUpdateData={handleUpdateLoveData}
                onNextPage={() => handleSelectPage('reply')}
                onPrevPage={() => handleSelectPage('intro')}
                theme={theme}
              />
            </motion.div>
          )}

          {currentPage === 'reply' && (
            <motion.div
              key="page-reply"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <Page3Reply
                data={loveData}
                replyState={replyState}
                onSubmitReply={(newReply) => setReplyState(newReply)}
                onPrevPage={() => handleSelectPage('message')}
                onRestart={() => handleSelectPage('intro')}
                theme={theme}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

