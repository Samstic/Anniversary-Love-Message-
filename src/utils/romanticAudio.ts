// Romantic Audio Engine for Background Soundtrack & Micro-Interactions

class RomanticAudioEngine {
  private audioElement: HTMLAudioElement | null = null;
  private isPlaying: boolean = false;
  private volume: number = 0.65;
  private currentUrl: string = 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3';

  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private initAudio(url?: string) {
    const targetUrl = url || this.currentUrl;
    if (!this.audioElement) {
      this.audioElement = new Audio(targetUrl);
      this.audioElement.loop = true;
      this.audioElement.volume = this.volume;
    } else if (url && this.audioElement.src !== url) {
      this.audioElement.src = url;
    }
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setMusicUrl(url: string) {
    if (!url) return;
    this.currentUrl = url;
    if (this.audioElement) {
      const wasPlaying = this.isPlaying;
      this.audioElement.src = url;
      if (wasPlaying) {
        this.audioElement.play().catch(() => {});
      }
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.audioElement) {
      this.audioElement.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public start(url?: string) {
    if (url) this.currentUrl = url;
    this.initAudio(this.currentUrl);
    if (!this.audioElement) return;

    this.audioElement.volume = this.volume;
    this.audioElement.play().then(() => {
      this.isPlaying = true;
    }).catch((e) => {
      console.warn('Audio play waiting for user interaction:', e);
    });
  }

  public pause() {
    this.isPlaying = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
  }

  public toggle(url?: string): boolean {
    if (this.isPlaying) {
      this.pause();
      return false;
    } else {
      this.start(url);
      return true;
    }
  }

  // Light, calm, ultra-fast 0-latency click sound for UI touches
  public playLightClick(pitchOffset: number = 0) {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const startFreq = 1400 + pitchOffset;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(650, now + 0.014);

    const peakGain = Math.min(0.08, 0.06 * (this.volume || 1));
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.001);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.018);
  }

  public playHeartbeatChime(pitchMultiplier: number = 1) {
    this.playLightClick((pitchMultiplier - 1) * 250);
  }

  public playCelebrationFanfare() {
    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const chordNotes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    chordNotes.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.05);
      gain.gain.setValueAtTime(0.001, now + idx * 0.05);
      gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 1.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 1.25);
    });
  }
}

export const romanticSynth = new RomanticAudioEngine();
