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
  warm: '♪ 晨光微風（鋼琴慢板）',
  hopeful: '♪ 青春晴空（輕快旋律）',
  romance: '♪ 心動星夜（抒情圓舞）',
  workplace: '♪ 都會脈動（節奏電鋼琴）',
  tense: '♪ 暴風前夕（懸疑弦樂）',
  dark: '♪ 暗巷警鐘（深沉低音）',
  politics: '♪ 權力殿堂（莊嚴進行）',
  nostalgic: '♪ 黃昏彼岸（懷舊八音盒）',
};

interface MelodicTrack {
  stepMs: number;
  melodyWave: OscillatorType;
  arpWave: OscillatorType;
  melody: number[]; // 32 steps
  arp: number[]; // 32 steps
  chords: number[][]; // 8 chords (4 steps each)
  volume: number;
  cutoff: number;
}

const F = {
  _: 0,
  C3: 130.81, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, G3: 196.0, Ab3: 207.65, A3: 220.0, Bb3: 233.08, B3: 246.94,
  C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.0, Ab4: 415.3, A4: 440.0, Bb4: 466.16, B4: 493.88,
  C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5,
};

const TRACKS: Record<BgmTrack, MelodicTrack> = {
  // 溫暖鋼琴敘事（C 大調：C - G/B - Am - Em - F - C - Dm7 - G）
  warm: {
    stepMs: 360,
    melodyWave: 'triangle',
    arpWave: 'sine',
    melody: [
      F.E5, F._, F.G5, F.E5, F.D5, F._, F.B4, F.G4,
      F.C5, F._, F.E5, F.C5, F.B4, F._, F.G4, F._,
      F.A4, F.C5, F.F5, F.E5, F.E5, F._, F.C5, F._,
      F.D5, F.E5, F.F5, F.E5, F.D5, F._, F._, F._,
    ],
    arp: [
      F.C4, F.G4, F.E4, F.G4, F.B3, F.G4, F.D4, F.G4,
      F.A3, F.E4, F.C4, F.E4, F.E3, F.B3, F.G4, F.B3,
      F.F3, F.C4, F.A4, F.C4, F.C4, F.G4, F.E4, F.G4,
      F.D4, F.A4, F.F4, F.A4, F.G3, F.D4, F.B4, F.D4,
    ],
    chords: [
      [F.C3, F.G3], [F.B3, F.G3], [F.A3, F.E3], [F.E3, F.B3],
      [F.F3, F.C4], [F.C3, F.G3], [F.D3, F.A3], [F.G3, F.D3],
    ],
    volume: 0.085,
    cutoff: 2200,
  },
  // 青春希望（G 大調輕快日系校園感）
  hopeful: {
    stepMs: 260,
    melodyWave: 'triangle',
    arpWave: 'triangle',
    melody: [
      F.B4, F.D5, F.G5, F._, F.Fs4, F.A4, F.D5, F._,
      F.G4, F.B4, F.E5, F.D5, F.B4, F._, F.G4, F._,
      F.C5, F.D5, F.E5, F.G5, F.D5, F._, F.B4, F._,
      F.A4, F.B4, F.C5, F.B4, F.A4, F._, F.G4, F._,
    ],
    arp: [
      F.G3, F.D4, F.B4, F.D4, F.D3, F.A3, F.Fs4, F.A3,
      F.E3, F.B3, F.G4, F.B3, F.B3, F.Fs4, F.D4, F.Fs4,
      F.C4, F.G4, F.E4, F.G4, F.G3, F.D4, F.B4, F.D4,
      F.A3, F.E4, F.C4, F.E4, F.D3, F.A3, F.Fs4, F.A3,
    ],
    chords: [
      [F.G3, F.D3], [F.D3, F.A3], [F.E3, F.B3], [F.B3, F.G3],
      [F.C3, F.G3], [F.G3, F.D3], [F.A3, F.E3], [F.D3, F.A3],
    ],
    volume: 0.085,
    cutoff: 2600,
  },
  // 戀愛浪漫（F 大調柔和抒情）
  romance: {
    stepMs: 410,
    melodyWave: 'sine',
    arpWave: 'sine',
    melody: [
      F.A4, F._, F.C5, F.F5, F.E5, F._, F.C5, F._,
      F.D5, F._, F.F5, F.A5, F.G5, F._, F.E5, F._,
      F.Bb4, F.D5, F.F5, F.E5, F.C5, F._, F.A4, F._,
      F.G4, F.A4, F.Bb4, F.A4, F.G4, F._, F.F4, F._,
    ],
    arp: [
      F.F3, F.C4, F.A4, F.C4, F.C4, F.G4, F.E4, F.G4,
      F.D4, F.A4, F.F4, F.A4, F.A3, F.E4, F.C4, F.E4,
      F.Bb3, F.F4, F.D4, F.F4, F.F3, F.C4, F.A4, F.C4,
      F.G3, F.D4, F.Bb4, F.D4, F.C3, F.G3, F.E4, F.G3,
    ],
    chords: [
      [F.F3, F.C4], [F.C3, F.G3], [F.D3, F.A3], [F.A3, F.E3],
      [F.Bb3, F.F3], [F.F3, F.C4], [F.G3, F.D3], [F.C3, F.G3],
    ],
    volume: 0.09,
    cutoff: 1900,
  },
  // 職場脈動（都會律動感）
  workplace: {
    stepMs: 250,
    melodyWave: 'triangle',
    arpWave: 'sine',
    melody: [
      F.E5, F._, F.D5, F.B4, F.C5, F._, F.G4, F._,
      F.A4, F.B4, F.C5, F.E5, F.D5, F._, F._, F._,
      F.G5, F._, F.E5, F.C5, F.D5, F._, F.B4, F.G4,
      F.A4, F.C5, F.B4, F.G4, F.E4, F._, F._, F._,
    ],
    arp: [
      F.A3, F.E4, F.C4, F.E4, F.G3, F.D4, F.B4, F.D4,
      F.F3, F.C4, F.A4, F.C4, F.G3, F.D4, F.B4, F.D4,
      F.C4, F.G4, F.E4, F.G4, F.G3, F.D4, F.B4, F.D4,
      F.F3, F.C4, F.A4, F.C4, F.E3, F.B3, F.G4, F.B3,
    ],
    chords: [
      [F.A3, F.E3], [F.G3, F.D3], [F.F3, F.C3], [F.G3, F.D3],
      [F.C3, F.G3], [F.G3, F.D3], [F.F3, F.C3], [F.E3, F.B3],
    ],
    volume: 0.078,
    cutoff: 2100,
  },
  // 緊張危機（A 小調懸疑脈動）
  tense: {
    stepMs: 270,
    melodyWave: 'sawtooth',
    arpWave: 'triangle',
    melody: [
      F.E5, F._, F.C5, F.B4, F.A4, F._, F._, F.E4,
      F.F5, F._, F.E5, F.D5, F.E5, F._, F._, F._,
      F.D5, F._, F.B4, F.A4, F.G4, F._, F.B4, F._,
      F.C5, F.B4, F.A4, F.Ab4, F.A4, F._, F._, F._,
    ],
    arp: [
      F.A3, F.C4, F.E4, F.C4, F.A3, F.C4, F.E4, F.C4,
      F.F3, F.A3, F.C4, F.A3, F.E3, F.Ab3, F.B3, F.Ab3,
      F.D3, F.F3, F.A3, F.F3, F.G3, F.B3, F.D4, F.B3,
      F.F3, F.A3, F.C4, F.A3, F.E3, F.Ab3, F.B3, F.E4,
    ],
    chords: [
      [F.A3, F.E3], [F.A3, F.E3], [F.F3, F.C3], [F.E3, F.B3],
      [F.D3, F.A3], [F.G3, F.D3], [F.F3, F.C3], [F.E3, F.B3],
    ],
    volume: 0.048,
    cutoff: 1300,
  },
  // 暗影警鐘（D 小調深沉壓迫）
  dark: {
    stepMs: 320,
    melodyWave: 'sawtooth',
    arpWave: 'triangle',
    melody: [
      F.D4, F._, F.F4, F.E4, F.D4, F._, F.A3, F._,
      F.Bb4, F._, F.A4, F.G4, F.F4, F._, F.E4, F._,
      F.G4, F._, F.F4, F.E4, F.D4, F._, F.C4, F._,
      F.E4, F.D4, F.C4, F.Bb3, F.A3, F._, F._, F._,
    ],
    arp: [
      F.D3, F.A3, F.F3, F.A3, F.D3, F.A3, F.F3, F.A3,
      F.Bb3, F.F3, F.D4, F.F3, F.A3, F.E3, F.C4, F.E3,
      F.G3, F.D4, F.Bb3, F.D4, F.F3, F.C4, F.A3, F.C4,
      F.E3, F.Bb3, F.G3, F.Bb3, F.A3, F.E3, F.A3, F._,
    ],
    chords: [
      [F.D3, F.A3], [F.D3, F.A3], [F.Bb3, F.F3], [F.A3, F.E3],
      [F.G3, F.D3], [F.F3, F.C3], [F.E3, F.Bb3], [F.A3, F.E3],
    ],
    volume: 0.045,
    cutoff: 1050,
  },
  // 權力殿堂（C 小調莊嚴戲劇）
  politics: {
    stepMs: 330,
    melodyWave: 'sawtooth',
    arpWave: 'sine',
    melody: [
      F.C5, F._, F.G4, F.Ab4, F.G4, F._, F.Eb4, F._,
      F.F4, F.G4, F.Ab4, F.Bb4, F.G4, F._, F._, F._,
      F.Eb5, F._, F.D5, F.C5, F.Bb4, F._, F.G4, F._,
      F.Ab4, F.G4, F.F4, F.D4, F.C4, F._, F._, F._,
    ],
    arp: [
      F.C3, F.G3, F.Eb4, F.G3, F.C3, F.G3, F.Eb4, F.G3,
      F.F3, F.C4, F.Ab3, F.C4, F.G3, F.D4, F.B3, F.D4,
      F.Ab3, F.Eb4, F.C4, F.Eb4, F.Eb3, F.Bb3, F.G4, F.Bb3,
      F.F3, F.C4, F.Ab3, F.C4, F.G3, F.D4, F.B3, F.G3,
    ],
    chords: [
      [F.C3, F.G3], [F.C3, F.G3], [F.F3, F.C4], [F.G3, F.D3],
      [F.Ab3, F.Eb3], [F.Eb3, F.Bb3], [F.F3, F.C4], [F.G3, F.D3],
    ],
    volume: 0.052,
    cutoff: 1450,
  },
  // 黃昏回憶（F 大調溫柔懷舊八音盒感）
  nostalgic: {
    stepMs: 480,
    melodyWave: 'sine',
    arpWave: 'triangle',
    melody: [
      F.C5, F._, F.A4, F.F4, F.G4, F._, F.A4, F._,
      F.Bb4, F._, F.A4, F.G4, F.F4, F._, F._, F._,
      F.D5, F._, F.C5, F.A4, F.G4, F._, F.C5, F._,
      F.A4, F.G4, F.F4, F.G4, F.F4, F._, F._, F._,
    ],
    arp: [
      F.F3, F.C4, F.A4, F._, F.C3, F.G3, F.E4, F._,
      F.Bb3, F.F4, F.D4, F._, F.F3, F.C4, F.A4, F._,
      F.D3, F.A3, F.F4, F._, F.C3, F.G3, F.E4, F._,
      F.Bb3, F.F4, F.C4, F.G3, F.F3, F.C4, F.A4, F._,
    ],
    chords: [
      [F.F3, F.C4], [F.C3, F.G3], [F.Bb3, F.F3], [F.F3, F.C4],
      [F.D3, F.A3], [F.C3, F.G3], [F.Bb3, F.C3], [F.F3, F.C4],
    ],
    volume: 0.09,
    cutoff: 1850,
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
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

  private playTone(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    wave: OscillatorType,
    vol: number,
    dur: number,
    cutoff: number,
    attack = 0.03,
  ) {
    if (!freq || freq <= 0) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0008, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0006, now + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + dur + 0.06);
  }

  public playTrack(track: BgmTrack): void {
    if (this.currentTrack === track && this.timerId !== null) return;
    this.currentTrack = track;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.stepIdx = 0;

    // 柔和淡入轉場
    if (this.ctx && this.masterGain && !this.muted) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.25, now);
      this.masterGain.gain.linearRampToValueAtTime(1, now + 0.6);
    }

    const cfg = TRACKS[track];
    const playStep = () => {
      if (this.muted) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain || ctx.state !== 'running') return;

      const idx = this.stepIdx % 32;
      const stepSec = cfg.stepMs / 1000;

      // 1. 主旋律（帶柔化泛音）
      const mFreq = cfg.melody[idx];
      if (mFreq > 0) {
        this.playTone(ctx, this.masterGain, mFreq, cfg.melodyWave, cfg.volume, stepSec * 1.9, cfg.cutoff, 0.025);
        this.playTone(ctx, this.masterGain, mFreq * 2, 'sine', cfg.volume * 0.16, stepSec * 1.1, cfg.cutoff, 0.015);
      }

      // 2. 分解和弦伴奏
      const aFreq = cfg.arp[idx];
      if (aFreq > 0) {
        this.playTone(ctx, this.masterGain, aFreq, cfg.arpWave, cfg.volume * 0.42, stepSec * 1.35, cfg.cutoff * 0.85, 0.02);
      }

      // 3. 每 4 拍鋪底溫暖 Pad 和弦
      if (idx % 4 === 0) {
        const chord = cfg.chords[Math.floor(idx / 4) % cfg.chords.length];
        chord.forEach((cFreq) => {
          this.playTone(ctx, this.masterGain!, cFreq, 'sine', cfg.volume * 0.36, stepSec * 3.8, 950, 0.15);
        });
      }

      this.stepIdx += 1;
    };

    playStep();
    this.timerId = window.setInterval(playStep, cfg.stepMs);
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
  if (
    bg === 'banquet' ||
    (stageLabel && (stageLabel.includes('戀') || stageLabel.includes('婚') || stageLabel.includes('心動') || stageLabel.includes('同婚') || stageLabel.includes('新生命')))
  ) {
    return 'romance';
  }
  if (bg === 'office') return 'workplace';
  if (mood === 'hopeful' || bg === 'campus_night') return 'hopeful';
  return 'warm';
}
