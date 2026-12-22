export type PageId = 'intro' | 'message' | 'reply';

export type ThemeMode = 'dark' | 'light';

export interface MemoryCard {
  id: string;
  title: string;
  dateOrMoment: string;
  description: string;
  icon: 'sparkles' | 'heart' | 'smile' | 'star' | 'flame' | 'music';
}

export interface LovePromise {
  id: string;
  title: string;
  text: string;
  tag: string;
}

export interface LoveMessageData {
  recipientName: string;
  senderName: string;
  introTitle: string;
  introSubtitle: string;
  introButtonText?: string;
  memories: MemoryCard[];
  mainTitle: string;
  mainLetter: string;
  letterTone: 'passionate' | 'soulmate' | 'playful';
  promises: LovePromise[];
  replyPromptTitle: string;
  replyPromptSubtitle: string;
  replyOptions?: string[];
  passcode?: string;
  musicTitle?: string;
  musicUrl?: string;
  whatsappNumber?: string;
}

export interface HonestReplyState {
  selectedOption: string;
  customMessage: string;
  timestamp: string | null;
  hasSubmitted: boolean;
}

export interface FloatingLoveParticle {
  id: string;
  symbol: string;
  x: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  colorClass: string;
}
