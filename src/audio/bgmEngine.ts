export type BgmTrack =
  | 'warm'
  | 'hopeful'
  | 'romance'
  | 'workplace'
  | 'tense'
  | 'dark'
  | 'politics'
  | 'nostalgic';

export const BGM_LABELS: Record<BgmTrack, string> = {
  warm: '♪ 晨光微風',
  hopeful: '♪ 青春夏夜',
  romance: '♪ 心動微光',
  workplace: '♪ 城市脈動',
  tense: '♪ 暴風前夕',
  dark: '♪ 暗巷鼓聲',
  politics: '♪ 權力殿堂',
  nostalgic: '♪ 黃昏彼岸',
};

interface TrackConfig {
  tempoMs: number;
  wave: OscillatorType;
  bassWave: OscillatorType;
  notes: number[];
  bass: number[];
  volume: number;
}

const N = {
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
};

const TRACKS: Record<BgmTrack, TrackConfig> = {
  warm: {
    tempoMs: 420,
    wave: 'triangle',
    bassWave: 'sine',
    notes: [N.C5, N.E5, N.G5, N.E5, N.A4, N.C5, N.E5, N.C5, N.F4, N.A4, N.C5, N.A4, N.G4, N.B4, N.D5, N.B4],
    bass: [N.C3, 0, 0, 0, N.A3, 0, 0, 0, N.F3, 0, 0, 0, N.G3, 0, 0, 0],
    volume: 0.08,
  },
  hopeful: {
    tempoMs: 320,
    wave: 'sine',
    bassWave: 'triangle',
    notes: [N.G4, N.B4, N.D5, N.G5, N.E5, N.D5, N.B4, N.G4, N.C5, N.E5, N.G5, N.E5, N.D5, N.B4, N.A4, N.G4],
    bass: [N.G3, 0, N.D3, 0, N.E3, 0, N.B3, 0, N.C3, 0, N.G3, 0, N.D3, 0, N.G3, 0],
    volume: 0.085,
  },
  romance: {
    tempoMs: 460,
    wave: 'sine',
    bassWave: 'sine',
    notes: [N.E5, N.D5, N.C5, N.B4, N.A4, N.C5, N.E5, N.G5, N.F5, N.E5, N.D5, N.C5, N.B4, N.D5, N.G5, 0],
    bass: [N.C3, 0, 0, 0, N.A3, 0, 0, 0, N.F3, 0, 0, 0, N.G3, 0, 0, 0],
    volume: 0.085,
  },
  workplace: {
    tempoMs: 280,
    wave: 'triangle',
    bassWave: 'triangle',
    notes: [N.E4, N.G4, N.B4, N.E5, N.D5, N.B4, N.G4, N.E4, N.C5, N.B4, N.A4, N.G4, N.F4, N.A4, N.D5, N.B4],
    bass: [N.E3, 0, N.E3, 0, N.D3, 0, N.D3, 0, N.C3, 0, N.C3, 0, N.B3, 0, N.B3, 0],
    volume: 0.075,
  },
  tense: {
    tempoMs: 340,
    wave: 'sawtooth',
    bassWave: 'triangle',
    notes: [N.A4, N.C5, N.E5, N.C5, N.G4, N.B4, N.D5, N.B4, N.F4, N.A4, N.C5, N.A4, N.E4, N.G4, N.B4, N.E5],
    bass: [N.A3, N.A3, 0, N.A3, N.G3, N.G3, 0, N.G3, N.F3, N.F3, 0, N.F3, N.E3, 0, N.E3, 0],
    volume: 0.045,
  },
  dark: {
    tempoMs: 360,
    wave: 'square',
    bassWave: 'sawtooth',
    notes: [N.D4, 0, N.F4, N.A4, N.D4, 0, N.E4, N.F4, N.C4, 0, N.E4, N.G4, N.A3, 0, N.D4, 0],
    bass: [N.D3, 0, N.D3, 0, N.D3, 0, N.C3, 0, N.C3, 0, N.C3, 0, N.A3, 0, N.D3, 0],
    volume: 0.038,
  },
  politics: {
    tempoMs: 380,
    wave: 'sawtooth',
    bassWave: 'sine',
    notes: [N.D4, N.A4, N.F4, N.D4, N.G4, N.D5, N.B4, N.G4, N.E4, N.B4, N.G4, N.E4, N.A4, N.E5, N.C5, N.A4],
    bass: [N.D3, 0, N.D3, 0, N.G3, 0, N.G3, 0, N.E3, 0, N.E3, 0, N.A3, 0, N.A3, 0],
    volume: 0.045,
  },
  nostalgic: {
    tempoMs: 560,
    wave: 'sine',
    bassWave: 'sine',
    notes: [N.F4, N.A4, N.C5, N.F5, N.E5, N.C5, N.A4, N.G4, N.D4, N.F4, N.A4, N.C5, N.G4, N.A4, N.C5, 0],
    bass: [N.F3, 0, 0, 0, N.C3, 0, 0, 0, N.D3, 0, 0, 0, N.C3, 0, 0, 0],
    volume: 0.085,
  },
};

class BgmManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private currentTrack: BgmTrack | null = null;
  private timerId: number | null = null;
  private stepIdx = 0;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAndPlay(track: BgmTrack): void {
    this.ensureContext();
    this.playTrack(track);
  }

  public playTrack(track: BgmTrack): void {
    if (this.currentTrack === track && this.timerId !== null) return;
    this.currentTrack = track;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.stepIdx = 0;

    const cfg = TRACKS[track];
    const playStep = () => {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain || ctx.state !== 'running') return;

      const idx = this.stepIdx % cfg.notes.length;
      const freq = cfg.notes[idx];
      const bassFreq = cfg.bass[idx];
      const now = ctx.currentTime;
      const dur = (cfg.tempoMs / 1000) * 1.35;

      if (freq > 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = track === 'dark' || track === 'tense' || track === 'politics' ? 1200 : 2400;

        osc.type = cfg.wave;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(cfg.volume, now + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + dur + 0.05);
      }

      if (bassFreq > 0) {
        const bOsc = ctx.createOscillator();
        const bGain = ctx.createGain();
        bOsc.type = cfg.bassWave;
        bOsc.frequency.setValueAtTime(bassFreq, now);
        bGain.gain.setValueAtTime(0.001, now);
        bGain.gain.linearRampToValueAtTime(cfg.volume * 0.75, now + 0.04);
        bGain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.5);
        bOsc.connect(bGain);
        bGain.connect(this.masterGain);
        bOsc.start(now);
        bOsc.stop(now + dur * 1.5 + 0.05);
      }

      this.stepIdx += 1;
    };

    playStep();
    this.timerId = window.setInterval(playStep, cfg.tempoMs);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : 1, this.ctx.currentTime);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }
}

export const bgmEngine = new BgmManager();

export function resolveBgmTrack(mood?: string, age?: number, bg?: string, stageLabel?: string): BgmTrack {
  if (bg === 'seaside' || (age !== undefined && age >= 60)) return 'nostalgic';
  if (bg === 'parliament' || (stageLabel && stageLabel.includes('政'))) return 'politics';
  if (bg === 'prison' || bg === 'temple' || mood === 'dark') return 'dark';
  if (bg === 'court' || bg === 'hospital' || mood === 'tense') return 'tense';
  if (bg === 'banquet' || (stageLabel && (stageLabel.includes('戀') || stageLabel.includes('婚') || stageLabel.includes('新生命')))) {
    return 'romance';
  }
  if (bg === 'office') return 'workplace';
  if (mood === 'hopeful' || bg === 'campus_night') return 'hopeful';
  return 'warm';
}
