import { LoveMessageData } from '../types';

export const INITIAL_LOVE_DATA: LoveMessageData = {
  recipientName: 'Bidemi',
  senderName: 'Your Love',
  introTitle: 'Section One — The Beginning',
  introSubtitle: 'August 16th. Some dates become ordinary memories. Others become a part of who you are. August 16th became one of mine because it gave me you. Happy Anniversary, Bidemi. ❤️',
  introButtonText: 'Read My Heart\'s Letter 💌',
  musicTitle: 'Our Romantic Soundtrack 🎶',
  musicUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
  whatsappNumber: '2348024496408',
  memories: [
    {
      id: 'mem-1',
      title: 'An Extraordinary Love',
      dateOrMoment: 'August 16th',
      description: 'If someone had told me that one person could make ordinary days feel extraordinary, I probably wouldn\'t have believed them. But then you came into my life.',
      icon: 'sparkles',
    },
    {
      id: 'mem-2',
      title: 'Loving Me Through Everything',
      dateOrMoment: 'Every Single Day',
      description: 'You have loved me in ways I never imagined someone could. You have celebrated my wins, stayed through my flaws, laughed at my jokes, listened to my silence, and somehow found reasons to keep choosing me.',
      icon: 'heart',
    },
    {
      id: 'mem-3',
      title: 'Rare & Precious Grace',
      dateOrMoment: 'Forever Grateful',
      description: 'I know there are days I could have loved better, spoken better, shown up better, and done more. Yet, somehow, you still look at me with love. That kind of love is rare, and I\'ll never stop being grateful for it.',
      icon: 'star',
    },
  ],
  mainTitle: 'Section Two — Thank You for Loving Me',
  letterTone: 'soulmate',
  mainLetter: `To my beautiful Bidemi,

There are moments when I genuinely wonder what I did to deserve someone as patient, kind, and loving as you. You don't just love me when it's easy; you love me through everything, bringing calm to my storms and warmth to my life.

You have shown me the true meaning of partnership, tenderness, and grace. Every laugh we share, every quiet glance, and every obstacle we overcome together reminds me how extraordinarily blessed I am to call you mine.

Thank you for loving me, for believing in us, and for making my world brighter just by being in it. Here is to our anniversary, and to all the beautiful tomorrows waiting for us.`,
  promises: [
    {
      id: 'prom-1',
      title: 'Enduring Patience & Kindness',
      text: 'To love you through every season, bringing calm to our storms and warmth to your heart forever.',
      tag: 'Forever Yours',
    },
    {
      id: 'prom-2',
      title: 'Choosing You Every Day',
      text: 'To celebrate your wins, cherish your laughter, and hold you close through every silence.',
      tag: 'Our Anniversary',
    },
    {
      id: 'prom-3',
      title: 'Unwavering Devotion',
      text: 'To always strive to love better, speak better, show up better, and honor the rare love you give me.',
      tag: 'Sacred Vow',
    },
  ],
  replyPromptTitle: 'Section Three — Her Honest Reply',
  replyPromptSubtitle: 'No pressure, no expectations—just your honest truth, Bidemi. How does your heart reply?',
  replyOptions: [
    'My Heart Beats for You Too ❤️',
    'You Just Made My Whole Week ✨',
    'I Value You Deeply & Want to See Where This Goes 🌸',
  ],
  passcode: 'love123',
};
