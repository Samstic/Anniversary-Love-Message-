import React, { useState } from 'react';
import {
  X,
  Save,
  Edit3,
  Image as ImageIcon,
  Video,
  Heart,
  Plus,
  Trash2,
  Sparkles,
  Link,
  Check,
  RotateCcw,
  Database,
  Lock,
  MessageCircleHeart,
  Shield,
  Music,
  Upload,
  MessageCircle,
  Code,
  Download,
  Copy,
} from 'lucide-react';
import { LoveMessageData, MemoryCard, LovePromise, ThemeMode } from '../types';
import { romanticSynth } from '../utils/romanticAudio';
import { formatMediaUrl, fileToBase64 } from '../utils/mediaUtils';
import { SupabaseTestComponent } from './SupabaseTestComponent';
import { DEFAULT_FLOATING_ITEMS } from './FloatingLoveFrames';

interface FloatingItem {
  id: string;
  type: 'video' | 'image' | 'text';
  url?: string;
  title?: string;
  text?: string;
  subtitle?: string;
  top: string;
  left: string;
  size: 'sm' | 'md' | 'lg';
  animationDelay: string;
  animationDuration: string;
  floatType: 'float-1' | 'float-2' | 'float-3' | 'float-4';
  rotation: string;
}

interface EditStudioModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: LoveMessageData;
  onUpdateData: (newData: Partial<LoveMessageData>) => void;
  floatingItems: FloatingItem[];
  onUpdateFloatingItems: (items: FloatingItem[]) => void;
  theme: ThemeMode;
}

export const EditStudioModal: React.FC<EditStudioModalProps> = ({
  isOpen,
  onClose,
  data,
  onUpdateData,
  floatingItems,
  onUpdateFloatingItems,
  theme,
}) => {
  const [activeTab, setActiveTab] = useState<
    'general' | 'letter' | 'memories' | 'reply' | 'media' | 'code' | 'supabase'
  >('general');

  // Form State - General & Security
  const [recipientName, setRecipientName] = useState(data.recipientName || '');
  const [senderName, setSenderName] = useState(data.senderName || '');
  const [introTitle, setIntroTitle] = useState(data.introTitle || '');
  const [introSubtitle, setIntroSubtitle] = useState(data.introSubtitle || '');
  const [introButtonText, setIntroButtonText] = useState(data.introButtonText || '');
  const [passcode, setPasscode] = useState(data.passcode || 'love123');
  const [musicTitle, setMusicTitle] = useState(data.musicTitle || 'Our Romantic Soundtrack 🎶');
  const [musicUrl, setMusicUrl] = useState(data.musicUrl || '');

  // Form State - Letter
  const [mainTitle, setMainTitle] = useState(data.mainTitle || '');
  const [mainLetter, setMainLetter] = useState(data.mainLetter || '');

  // Form State - Memories & Promises
  const [memories, setMemories] = useState<MemoryCard[]>(data.memories || []);
  const [promises, setPromises] = useState<LovePromise[]>(data.promises || []);

  // Form State - Reply Section
  const [whatsappNumber, setWhatsappNumber] = useState(data.whatsappNumber || '08024496408');
  const [replyPromptTitle, setReplyPromptTitle] = useState(data.replyPromptTitle || '');
  const [replyPromptSubtitle, setReplyPromptSubtitle] = useState(data.replyPromptSubtitle || '');
  const [replyOptions, setReplyOptions] = useState<string[]>(
    data.replyOptions && data.replyOptions.length >= 3
      ? data.replyOptions
      : [
          'My Heart Beats for You Too ❤️',
          'You Just Made My Whole Week ✨',
          'I Value You Deeply & Want to See Where This Goes 🌸',
        ]
  );

  // Google Drive & New Media State
  const [gdriveUrl, setGdriveUrl] = useState('');
  const [mediaTitle, setMediaTitle] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'image' | 'text'>('image');
  const [customText, setCustomText] = useState('');
  const [customSub, setCustomSub] = useState('');
  const [linkSuccessMsg, setLinkSuccessMsg] = useState('');

  // Sync internal form state whenever modal opens or external data changes
  React.useEffect(() => {
    if (isOpen) {
      setRecipientName(data.recipientName || '');
      setSenderName(data.senderName || '');
      setIntroTitle(data.introTitle || '');
      setIntroSubtitle(data.introSubtitle || '');
      setIntroButtonText(data.introButtonText || '');
      setPasscode(data.passcode || 'love123');
      setMusicTitle(data.musicTitle || 'Our Romantic Soundtrack 🎶');
      setMusicUrl(data.musicUrl || '');
      setMainTitle(data.mainTitle || '');
      setMainLetter(data.mainLetter || '');
      setMemories(data.memories || []);
      setPromises(data.promises || []);
      setWhatsappNumber(data.whatsappNumber || '08024496408');
      setReplyPromptTitle(data.replyPromptTitle || '');
      setReplyPromptSubtitle(data.replyPromptSubtitle || '');
      setReplyOptions(
        data.replyOptions && data.replyOptions.length >= 3
          ? data.replyOptions
          : [
              'My Heart Beats for You Too ❤️',
              'You Just Made My Whole Week ✨',
              'I Value You Deeply & Want to See Where This Goes 🌸',
            ]
      );
    }
  }, [isOpen, data]);

  if (!isOpen) return null;

  const handleAudioFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    romanticSynth.playLightClick(160);
    try {
      let url = '';
      try {
        url = await fileToBase64(file);
      } catch (err) {
        url = URL.createObjectURL(file);
      }
      const songTitle = file.name.replace(/\.[^/.]+$/, '') || 'Our Custom Soundtrack 🎶';
      setMusicTitle(songTitle);
      setMusicUrl(url);
      onUpdateData({ musicUrl: url, musicTitle: songTitle });
      romanticSynth.setMusicUrl(url);
      setLinkSuccessMsg(`New soundtrack "${songTitle}" uploaded & playing! 🎶`);
      setTimeout(() => setLinkSuccessMsg(''), 4000);
    } catch (err) {
      console.error('Failed to load audio file:', err);
    }
  };

  const handleSaveAllText = (e: React.FormEvent) => {
    e.preventDefault();
    romanticSynth.playCelebrationFanfare();
    if (musicUrl) {
      romanticSynth.setMusicUrl(musicUrl);
    }
    onUpdateData({
      recipientName,
      senderName,
      introTitle,
      introSubtitle,
      introButtonText,
      passcode,
      musicTitle,
      musicUrl,
      mainTitle,
      mainLetter,
      memories,
      promises,
      whatsappNumber,
      replyPromptTitle,
      replyPromptSubtitle,
      replyOptions,
    });
    setLinkSuccessMsg('All text edits & soundtrack saved instantly across the app! ✨');
    setTimeout(() => setLinkSuccessMsg(''), 3000);
  };

  const handleAddMemory = () => {
    romanticSynth.playLightClick(150);
    const newMem: MemoryCard = {
      id: `mem-${Date.now()}`,
      title: 'Our Special Moment',
      dateOrMoment: 'Special Date',
      description: 'A beautiful memory we share together...',
      icon: 'sparkles',
    };
    setMemories([...memories, newMem]);
  };

  const handleDeleteMemory = (id: string) => {
    romanticSynth.playLightClick(100);
    setMemories(memories.filter((m) => m.id !== id));
  };

  const handleAddPromise = () => {
    romanticSynth.playLightClick(150);
    const newProm: LovePromise = {
      id: `prom-${Date.now()}`,
      title: 'A Sacred Promise',
      text: 'My heartfelt promise to you always...',
      tag: 'Sacred Vow',
    };
    setPromises([...promises, newProm]);
  };

  const handleDeletePromise = (id: string) => {
    romanticSynth.playLightClick(100);
    setPromises(promises.filter((p) => p.id !== id));
  };

  const handleAddGDriveLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!gdriveUrl && mediaType !== 'text') return;

    romanticSynth.playLightClick(180);
    const formattedUrl = formatMediaUrl(gdriveUrl, mediaType);

    const floatTypes: FloatingItem['floatType'][] = ['float-1', 'float-2', 'float-3', 'float-4'];
    const randomFloat = floatTypes[Math.floor(Math.random() * floatTypes.length)];
    const randomTop = `${Math.floor(Math.random() * 65 + 10)}%`;
    const randomLeft = `${Math.floor(Math.random() * 75 + 5)}%`;
    const randomRot = `${Math.floor(Math.random() * 14 - 7)}deg`;

    const newItem: FloatingItem = {
      id: `media-${Date.now()}`,
      type: mediaType,
      url: mediaType !== 'text' ? formattedUrl : undefined,
      title: mediaTitle || (mediaType === 'video' ? 'Google Drive Video 🎥' : 'Google Drive Photo 📸'),
      text: mediaType === 'text' ? customText : undefined,
      subtitle: mediaType === 'text' ? customSub : undefined,
      top: randomTop,
      left: randomLeft,
      size: 'md',
      animationDelay: '0s',
      animationDuration: `${20 + Math.random() * 6}s`,
      floatType: randomFloat,
      rotation: randomRot,
    };

    onUpdateFloatingItems([newItem, ...floatingItems]);
    setGdriveUrl('');
    setMediaTitle('');
    setCustomText('');
    setCustomSub('');
    setLinkSuccessMsg('New item instantly added to page background! 💖');
    setTimeout(() => setLinkSuccessMsg(''), 3000);
  };

  const handleDeleteFloatingItem = (id: string) => {
    romanticSynth.playLightClick(100);
    onUpdateFloatingItems(floatingItems.filter((item) => item.id !== id));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    romanticSynth.playLightClick(150);

    const newUploaded: FloatingItem[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const isVideo = file.type.startsWith('video/');
      const isImage = file.type.startsWith('image/');

      if (!isVideo && !isImage) continue;

      let fileUrl = '';
      if (isImage) {
        try {
          fileUrl = await fileToBase64(file);
        } catch (err) {
          fileUrl = URL.createObjectURL(file);
        }
      } else {
        fileUrl = URL.createObjectURL(file);
      }

      const floatTypes: FloatingItem['floatType'][] = ['float-1', 'float-2', 'float-3', 'float-4'];
      const randomFloat = floatTypes[Math.floor(Math.random() * floatTypes.length)];

      newUploaded.push({
        id: `upload-${Date.now()}-${i}`,
        type: isVideo ? 'video' : 'image',
        url: fileUrl,
        title: file.name.split('.')[0] || (isVideo ? 'Our Video 💕' : 'Our Photo 📸'),
        top: `${Math.floor(Math.random() * 65 + 10)}%`,
        left: `${Math.floor(Math.random() * 75 + 5)}%`,
        size: 'md',
        animationDelay: `${i * 0.4}s`,
        animationDuration: `${20 + Math.random() * 6}s`,
        floatType: randomFloat,
        rotation: `${Math.floor(Math.random() * 14 - 7)}deg`,
      });
    }

    onUpdateFloatingItems([...newUploaded, ...floatingItems]);
    setLinkSuccessMsg('Upload reflected instantly on the page!');
    setTimeout(() => setLinkSuccessMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className={`w-full max-w-4xl max-h-[92vh] rounded-3xl border shadow-2xl flex flex-col overflow-hidden relative ${
          theme === 'light'
            ? 'bg-white border-pink-300 text-stone-900 shadow-pink-300/60'
            : 'bg-[#1b0d18] border-pink-500/40 text-stone-100 shadow-pink-950/80'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-pink-500/30">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 flex items-center justify-center font-bold text-stone-950 shadow-md">
              <Edit3 className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-lg sm:text-xl leading-tight">
                Creator Edit Studio
              </h2>
              <p className="text-xs text-amber-400 font-medium">
                Edit Every Single Text, Password, & Upload Media
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              romanticSynth.playLightClick(100);
              onClose();
            }}
            className="p-2 rounded-full hover:bg-pink-950/50 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-pink-500/20 bg-pink-950/30 overflow-x-auto text-xs sm:text-sm">
          <button
            onClick={() => setActiveTab('general')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'general'
                ? 'border-amber-400 text-amber-300 bg-pink-900/30'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Intro & Passcode</span>
          </button>

          <button
            onClick={() => setActiveTab('letter')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'letter'
                ? 'border-amber-400 text-amber-300 bg-pink-900/30'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Love Letter</span>
          </button>

          <button
            onClick={() => setActiveTab('memories')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'memories'
                ? 'border-amber-400 text-amber-300 bg-pink-900/30'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Memories & Promises</span>
          </button>

          <button
            onClick={() => setActiveTab('reply')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'reply'
                ? 'border-amber-400 text-amber-300 bg-pink-900/30'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <MessageCircleHeart className="w-4 h-4" />
            <span>Her Reply Section</span>
          </button>

          <button
            onClick={() => setActiveTab('media')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'media'
                ? 'border-amber-400 text-amber-300 bg-pink-900/30'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>Floating Media ({floatingItems.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'code'
                ? 'border-amber-400 text-amber-300 bg-amber-950/40'
                : 'border-transparent text-stone-400 hover:text-amber-300'
            }`}
          >
            <Code className="w-4 h-4 text-amber-400" />
            <span>Permanent Code</span>
          </button>

          <button
            onClick={() => setActiveTab('supabase')}
            className={`px-4 sm:px-5 py-3 font-semibold transition-colors shrink-0 flex items-center gap-1.5 border-b-2 ${
              activeTab === 'supabase'
                ? 'border-emerald-400 text-emerald-300 bg-emerald-950/40'
                : 'border-transparent text-stone-400 hover:text-emerald-300'
            }`}
          >
            <Database className="w-4 h-4 text-emerald-400" />
            <span>Cloud DB</span>
          </button>
        </div>

        {/* Success Toast Banner */}
        {linkSuccessMsg && (
          <div className="bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 px-4 py-2 text-xs font-bold flex items-center justify-center gap-2">
            <Check className="w-4 h-4" />
            <span>{linkSuccessMsg}</span>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: General & Security */}
          {activeTab === 'general' && (
            <form onSubmit={handleSaveAllText} className="space-y-5">
              {/* Background Music Upload Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-950/60 to-[#220d1c] border border-pink-500/40 space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Music className="w-5 h-5 text-amber-400 shrink-0 animate-pulse" />
                    <div>
                      <span className="text-xs font-bold text-amber-300 block">
                        Romantic Background Soundtrack 🎶
                      </span>
                      <span className="text-[11px] text-stone-300">
                        Upload your song file or paste audio link
                      </span>
                    </div>
                  </div>
                  <label className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 hover:from-pink-400 hover:to-amber-300 text-stone-950 text-xs font-bold flex items-center gap-1.5 transition-all shadow-md active:scale-95 shrink-0">
                    <Music className="w-3.5 h-3.5" />
                    <span>Upload Song File</span>
                    <input
                      type="file"
                      accept="audio/*"
                      onChange={handleAudioFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-400 mb-1">
                      Song Title / Display Name:
                    </label>
                    <input
                      type="text"
                      value={musicTitle}
                      onChange={(e) => setMusicTitle(e.target.value)}
                      placeholder="e.g. Our Romantic Melody 🎵"
                      className="w-full px-3 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-400 mb-1">
                      Audio File URL / Link:
                    </label>
                    <input
                      type="text"
                      value={musicUrl}
                      onChange={(e) => setMusicUrl(e.target.value)}
                      placeholder="Paste MP3 or audio link..."
                      className="w-full px-3 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-pink-950/30 border border-pink-500/30 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-amber-300 block">
                      Secret Password Protection:
                    </span>
                    <span className="text-[11px] text-stone-300">
                      Hidden passcode required to open Creator Edit Studio
                    </span>
                  </div>
                </div>
                <input
                  type="text"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-32 px-3 py-1.5 rounded-xl border border-pink-500/50 bg-[#12070e] text-amber-300 text-xs font-bold focus:border-amber-400 focus:outline-none"
                  placeholder="e.g. love123"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                    Her Name (Recipient):
                  </label>
                  <input
                    type="text"
                    value={recipientName}
                    onChange={(e) => setRecipientName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none font-medium"
                    placeholder="e.g. Bidemi"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                    Your Name / Signature:
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none font-medium"
                    placeholder="e.g. Your Love"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 1 Section Title:
                </label>
                <input
                  type="text"
                  value={introTitle}
                  onChange={(e) => setIntroTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 1 Intro Subtitle Message:
                </label>
                <textarea
                  rows={3}
                  value={introSubtitle}
                  onChange={(e) => setIntroSubtitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none leading-relaxed font-serif"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 1 Continue Button Text:
                </label>
                <input
                  type="text"
                  value={introButtonText}
                  onChange={(e) => setIntroButtonText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none"
                  placeholder="e.g. Read My Heart's Letter 💌"
                />
              </div>

              {/* Romantic Background Audio Track Section */}
              <div className="p-4 rounded-2xl border border-pink-500/40 bg-pink-950/30 space-y-3">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-amber-400" />
                  <h4 className="font-serif font-bold text-sm text-pink-200">
                    Background Romantic Soundtrack
                  </h4>
                </div>
                <div className="space-y-2">
                  <div>
                    <label className="block text-[11px] text-stone-300 mb-1">Song Display Title:</label>
                    <input
                      type="text"
                      value={musicTitle}
                      onChange={(e) => setMusicTitle(e.target.value)}
                      placeholder="e.g. Our Special Song 🎶"
                      className="w-full px-3.5 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-stone-300 mb-1">Direct MP3 Audio Link or Upload:</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="url"
                        value={musicUrl}
                        onChange={(e) => {
                          setMusicUrl(e.target.value);
                          if (e.target.value) {
                            romanticSynth.setMusicUrl(e.target.value);
                          }
                        }}
                        placeholder="Paste MP3 audio URL (e.g. https://.../song.mp3)..."
                        className="w-full px-3.5 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
                      />
                      <label className="cursor-pointer px-3 py-2 rounded-xl bg-pink-900/80 hover:bg-pink-800 border border-pink-500/50 text-pink-100 text-xs font-semibold shrink-0 flex items-center gap-1 transition-colors">
                        <Upload className="w-3.5 h-3.5 text-amber-300" />
                        <span>Upload Audio</span>
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={handleAudioFileUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Save className="w-4 h-4" />
                  <span>Save General Texts & Passcode</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: Love Letter */}
          {activeTab === 'letter' && (
            <form onSubmit={handleSaveAllText} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 2 Main Letter Title:
                </label>
                <input
                  type="text"
                  value={mainTitle}
                  onChange={(e) => setMainTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none font-serif font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Main Love Letter Body:
                </label>
                <textarea
                  rows={10}
                  value={mainLetter}
                  onChange={(e) => setMainLetter(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none leading-relaxed font-serif"
                  placeholder="Write your heart out..."
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Love Letter Body</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: Memories & Promises */}
          {activeTab === 'memories' && (
            <form onSubmit={handleSaveAllText} className="space-y-8">
              {/* Memories Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-pink-500/30 pb-2">
                  <h4 className="font-serif font-bold text-base text-amber-300">
                    Page 1 Memory Cards ({memories.length}):
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddMemory}
                    className="px-3 py-1.5 rounded-xl bg-pink-900/60 hover:bg-pink-800/60 border border-pink-500/40 text-pink-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-300" />
                    <span>Add Memory</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {memories.map((mem, idx) => (
                    <div
                      key={mem.id}
                      className="p-4 rounded-2xl border border-pink-900/40 bg-[#12070e] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-400">
                          Memory #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteMemory(mem.id)}
                          className="p-1 rounded text-rose-400 hover:bg-rose-950/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={mem.title}
                          onChange={(e) => {
                            const updated = [...memories];
                            updated[idx].title = e.target.value;
                            setMemories(updated);
                          }}
                          placeholder="Memory Title"
                          className="px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={mem.dateOrMoment}
                          onChange={(e) => {
                            const updated = [...memories];
                            updated[idx].dateOrMoment = e.target.value;
                            setMemories(updated);
                          }}
                          placeholder="Date or Moment Tag"
                          className="px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={mem.description}
                        onChange={(e) => {
                          const updated = [...memories];
                          updated[idx].description = e.target.value;
                          setMemories(updated);
                        }}
                        placeholder="Memory Description..."
                        className="w-full px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white font-serif"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Promises Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-pink-500/30 pb-2">
                  <h4 className="font-serif font-bold text-base text-amber-300">
                    Page 2 Sacred Promises ({promises.length}):
                  </h4>
                  <button
                    type="button"
                    onClick={handleAddPromise}
                    className="px-3 py-1.5 rounded-xl bg-pink-900/60 hover:bg-pink-800/60 border border-pink-500/40 text-pink-200 text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-amber-300" />
                    <span>Add Promise</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {promises.map((prom, idx) => (
                    <div
                      key={prom.id}
                      className="p-4 rounded-2xl border border-pink-900/40 bg-[#12070e] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-amber-400">
                          Promise #{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeletePromise(prom.id)}
                          className="p-1 rounded text-rose-400 hover:bg-rose-950/50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={prom.title}
                          onChange={(e) => {
                            const updated = [...promises];
                            updated[idx].title = e.target.value;
                            setPromises(updated);
                          }}
                          placeholder="Promise Title"
                          className="px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white font-bold"
                        />
                        <input
                          type="text"
                          value={prom.tag}
                          onChange={(e) => {
                            const updated = [...promises];
                            updated[idx].tag = e.target.value;
                            setPromises(updated);
                          }}
                          placeholder="Tag Badge (e.g. Forever Yours)"
                          className="px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white"
                        />
                      </div>

                      <textarea
                        rows={2}
                        value={prom.text}
                        onChange={(e) => {
                          const updated = [...promises];
                          updated[idx].text = e.target.value;
                          setPromises(updated);
                        }}
                        placeholder="Promise Text..."
                        className="w-full px-3 py-2 rounded-xl border border-pink-500/30 bg-black/40 text-xs text-white font-serif"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Memories & Promises</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 4: Her Reply Section */}
          {activeTab === 'reply' && (
            <form onSubmit={handleSaveAllText} className="space-y-5">
              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-2">
                <label className="block text-xs font-bold uppercase text-emerald-300 flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Target WhatsApp Reply Phone Number:</span>
                </label>
                <input
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="e.g. 08024496408 or 2348024496408"
                  className="w-full px-4 py-2.5 rounded-xl border border-emerald-500/50 bg-[#091710] text-emerald-100 text-sm focus:border-amber-400 focus:outline-none font-mono font-semibold"
                />
                <p className="text-[11px] text-emerald-200/80">
                  All pre-registered or custom replies submitted on Page 3 will automatically open WhatsApp directed to this number.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 3 Section Title:
                </label>
                <input
                  type="text"
                  value={replyPromptTitle}
                  onChange={(e) => setReplyPromptTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none font-serif font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-amber-400 mb-1.5">
                  Page 3 Subtitle Message:
                </label>
                <textarea
                  rows={2}
                  value={replyPromptSubtitle}
                  onChange={(e) => setReplyPromptSubtitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-sm focus:border-amber-400 focus:outline-none leading-relaxed"
                />
              </div>

              {/* Editable 3 Reply Options */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold uppercase text-amber-400">
                  Custom Reply Choice Buttons:
                </label>
                {replyOptions.map((opt, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="text-xs font-bold text-stone-400 shrink-0">#{idx + 1}</span>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const updated = [...replyOptions];
                        updated[idx] = e.target.value;
                        setReplyOptions(updated);
                      }}
                      className="w-full px-3.5 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none font-medium"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg flex items-center gap-2 hover:scale-105 active:scale-95 transition-transform"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Reply Section Texts</span>
                </button>
              </div>
            </form>
          )}

          {/* TAB 5: Google Drive & Media Manager */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              {/* Add Google Drive or Custom Link Section */}
              <div className="p-4 rounded-2xl border border-pink-500/40 bg-pink-950/30 space-y-4">
                <div className="flex items-center gap-2">
                  <Link className="w-4 h-4 text-amber-400" />
                  <h4 className="font-serif font-bold text-sm text-pink-200">
                    Add Google Drive Video / Photo or Custom Link
                  </h4>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed">
                  Paste any Google Drive share link (e.g.{' '}
                  <code className="text-amber-300 bg-black/40 px-1 py-0.5 rounded">
                    drive.google.com/file/d/.../view
                  </code>
                  ). It will automatically stream or render floating live on screen!
                </p>

                <form onSubmit={handleAddGDriveLink} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setMediaType('image')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                        mediaType === 'image'
                          ? 'bg-pink-500 text-stone-950 border-pink-400'
                          : 'bg-[#12070e] text-stone-300 border-pink-900/50'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>Photo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMediaType('video')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                        mediaType === 'video'
                          ? 'bg-pink-500 text-stone-950 border-pink-400'
                          : 'bg-[#12070e] text-stone-300 border-pink-900/50'
                      }`}
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Video</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMediaType('text')}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                        mediaType === 'text'
                          ? 'bg-pink-500 text-stone-950 border-pink-400'
                          : 'bg-[#12070e] text-stone-300 border-pink-900/50'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Love Text Frame</span>
                    </button>
                  </div>

                  {mediaType !== 'text' ? (
                    <div className="space-y-2">
                      <input
                        type="url"
                        value={gdriveUrl}
                        onChange={(e) => setGdriveUrl(e.target.value)}
                        placeholder="Paste Google Drive share link or direct video/image URL..."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs sm:text-sm focus:border-amber-400 focus:outline-none"
                      />
                      <input
                        type="text"
                        value={mediaTitle}
                        onChange={(e) => setMediaTitle(e.target.value)}
                        placeholder="Caption title (e.g. Our First Date 💖)"
                        className="w-full px-3.5 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={customText}
                        onChange={(e) => setCustomText(e.target.value)}
                        placeholder="Love message (e.g. You are my favorite thought 💖)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs sm:text-sm focus:border-amber-400 focus:outline-none font-serif"
                      />
                      <input
                        type="text"
                        value={customSub}
                        onChange={(e) => setCustomSub(e.target.value)}
                        placeholder="Subtitle (e.g. Always on my mind)"
                        className="w-full px-3.5 py-2 rounded-xl border border-pink-500/40 bg-[#12070e] text-stone-100 text-xs focus:border-amber-400 focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-pink-500 to-amber-400 text-stone-950 font-bold text-xs flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Instantly to Page</span>
                  </button>
                </form>

                {/* Local Upload Alternative */}
                <div className="pt-3 border-t border-pink-900/50 flex items-center justify-between">
                  <span className="text-xs text-stone-400">
                    Or Upload directly from device:
                  </span>
                  <label className="cursor-pointer px-3.5 py-1.5 rounded-xl bg-pink-900/60 hover:bg-pink-800/60 border border-pink-500/40 text-pink-200 text-xs font-semibold flex items-center gap-1.5 transition-colors">
                    <ImageIcon className="w-3.5 h-3.5 text-amber-300" />
                    <span>Upload Local File</span>
                    <input
                      type="file"
                      multiple
                      accept="video/*,image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Floating Items List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-serif font-bold text-sm text-pink-200">
                    Active Floating Frames ({floatingItems.length}):
                  </h4>
                  <button
                    onClick={() => {
                      if (confirm('Reset floating items to original romantic defaults?')) {
                        onUpdateFloatingItems(DEFAULT_FLOATING_ITEMS);
                        localStorage.removeItem('romantic_floating_items');
                        setLinkSuccessMsg('Reset to default romantic frames!');
                        setTimeout(() => setLinkSuccessMsg(''), 3000);
                      }
                    }}
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Defaults</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-72 overflow-y-auto pr-1">
                  {floatingItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl border border-pink-900/40 bg-[#12070e] flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {item.type === 'video' && (
                          <div className="w-10 h-10 rounded-lg bg-black overflow-hidden shrink-0 relative">
                            <video src={item.url} className="w-full h-full object-cover" />
                          </div>
                        )}
                        {item.type === 'image' && (
                          <div className="w-10 h-10 rounded-lg bg-black overflow-hidden shrink-0">
                            <img src={item.url} alt="" className="w-full h-full object-cover" />
                          </div>
                        )}
                        {item.type === 'text' && (
                          <div className="w-10 h-10 rounded-lg bg-pink-950 border border-pink-500/40 flex items-center justify-center shrink-0">
                            <Sparkles className="w-5 h-5 text-amber-400" />
                          </div>
                        )}

                        <div className="min-w-0">
                          <p className="font-bold text-stone-200 truncate">
                            {item.title || item.text || 'Floating Frame'}
                          </p>
                          <p className="text-[10px] text-pink-400 uppercase font-semibold">
                            {item.type} • {item.size}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleDeleteFloatingItem(item.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/50 transition-colors shrink-0"
                        title="Delete floating item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: Permanent Code & Export */}
          {activeTab === 'code' && (
            <div className="space-y-5">
              <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                  <Code className="w-5 h-5 text-amber-400" />
                  <span>Permanent Codebase Status</span>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  All your love letters, custom names, memories, sacred vows, WhatsApp number (<span className="font-mono text-amber-300 font-semibold">{whatsappNumber}</span>), and romantic soundtrack are stored permanently in the codebase (<code className="text-pink-300 font-mono">src/data/defaultLoveData.ts</code>).
                </p>
                <div className="p-3 rounded-xl bg-black/40 border border-amber-500/20 text-[11px] text-stone-300 space-y-1 font-mono">
                  <p className="text-emerald-400 font-semibold">✓ Permanent Code Defaults Ready for Export & Deployment</p>
                  <p>• File: <span className="text-pink-300">/src/data/defaultLoveData.ts</span></p>
                  <p>• File: <span className="text-pink-300">/src/components/FloatingLoveFrames.tsx</span></p>
                </div>
              </div>

              {/* Code Export Controls */}
              <div className="space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-pink-300">
                  Export Active Configuration as Code Files:
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const codeContent = `import { LoveMessageData } from '../types';

export const INITIAL_LOVE_DATA: LoveMessageData = ${JSON.stringify(
                        {
                          recipientName,
                          senderName,
                          introTitle,
                          introSubtitle,
                          introButtonText,
                          musicTitle,
                          musicUrl,
                          whatsappNumber,
                          memories,
                          mainTitle,
                          letterTone: 'soulmate',
                          mainLetter,
                          promises,
                          replyPromptTitle,
                          replyPromptSubtitle,
                          replyOptions,
                          passcode,
                        },
                        null,
                        2
                      )};
`;
                      navigator.clipboard.writeText(codeContent);
                      setLinkSuccessMsg('Copied defaultLoveData.ts code to clipboard! 📋');
                      setTimeout(() => setLinkSuccessMsg(''), 3000);
                    }}
                    className="p-3.5 rounded-xl bg-gradient-to-r from-pink-600 to-amber-500 hover:from-pink-500 hover:to-amber-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Copy defaultLoveData.ts Code</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const codeContent = `import { LoveMessageData } from '../types';

export const INITIAL_LOVE_DATA: LoveMessageData = ${JSON.stringify(
                        {
                          recipientName,
                          senderName,
                          introTitle,
                          introSubtitle,
                          introButtonText,
                          musicTitle,
                          musicUrl,
                          whatsappNumber,
                          memories,
                          mainTitle,
                          letterTone: 'soulmate',
                          mainLetter,
                          promises,
                          replyPromptTitle,
                          replyPromptSubtitle,
                          replyOptions,
                          passcode,
                        },
                        null,
                        2
                      )};
`;
                      const blob = new Blob([codeContent], { type: 'text/typescript' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'defaultLoveData.ts';
                      a.click();
                      URL.revokeObjectURL(url);
                      setLinkSuccessMsg('Downloaded defaultLoveData.ts file! 💾');
                      setTimeout(() => setLinkSuccessMsg(''), 3000);
                    }}
                    className="p-3.5 rounded-xl bg-pink-900/60 hover:bg-pink-800/80 border border-pink-500/40 text-pink-100 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download defaultLoveData.ts File</span>
                  </button>
                </div>
              </div>

              {/* Code Preview Box */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-amber-300">
                  Active defaultLoveData.ts Preview:
                </label>
                <textarea
                  readOnly
                  rows={8}
                  className="w-full p-3 rounded-xl bg-black/70 border border-pink-900/60 text-emerald-300 font-mono text-[11px] leading-tight focus:outline-none select-all"
                  value={`export const INITIAL_LOVE_DATA: LoveMessageData = ${JSON.stringify(
                    {
                      recipientName,
                      senderName,
                      introTitle,
                      introSubtitle,
                      introButtonText,
                      musicTitle,
                      musicUrl,
                      whatsappNumber,
                      memories,
                      mainTitle,
                      letterTone: 'soulmate',
                      mainLetter,
                      promises,
                      replyPromptTitle,
                      replyPromptSubtitle,
                      replyOptions,
                      passcode,
                    },
                    null,
                    2
                  )};`}
                />
              </div>
            </div>
          )}

          {/* TAB 7: Supabase Integration Test */}
          {activeTab === 'supabase' && <SupabaseTestComponent />}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-pink-500/30 bg-pink-950/20 flex items-center justify-between">
          <span className="text-xs text-amber-300 font-medium hidden sm:inline">
            ✨ Edits save instantly without reloading the page
          </span>
          <button
            onClick={() => {
              romanticSynth.playLightClick(100);
              onClose();
            }}
            className="px-6 py-2.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold text-xs ml-auto"
          >
            Close Edit Studio
          </button>
        </div>
      </div>
    </div>
  );
};
