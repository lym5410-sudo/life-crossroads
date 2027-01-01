import React, { useEffect, useMemo, useState } from 'react';
import { CAREERS } from '../data/careers';
import { COMPANION_META } from '../data/metadata';
import type { CompanionId, EndingDef, GameState } from '../types/game';

interface Props {
  state: GameState;
  ending: EndingDef;
  onComplete: () => void;
}

type ThemeKey =
  | 'politics_clean'
  | 'dark_prison'
  | 'redemption'
  | 'medical'
  | 'tech'
  | 'biz'
  | 'creative'
  | 'trades'
  | 'family_love'
  | 'peaceful_single';

interface ThemeVisual {
  key: ThemeKey;
  bgGradient: string;
  accent: string;
  tagline: string;
}

const DURATION_MS = 4800;

function resolveTheme(state: GameState, ending: EndingDef): ThemeVisual {
  const career = state.careerId ? CAREERS.find((c) => c.id === state.careerId) : null;

  if (ending.category === '暗影' || state.flags.prison_time) {
    return {
      key: 'dark_prison',
      bgGradient: 'radial-gradient(circle at 50% 35%, #3b0a1a 0%, #0f172a 65%, #020617 100%)',
      accent: '#f43f5e',
      tagline: '迷霧與警鐘・一念之差的代價',
    };
  }
  if (ending.category === '救贖' || state.flags.redeemed) {
    return {
      key: 'redemption',
      bgGradient: 'radial-gradient(circle at 50% 60%, #92400e 0%, #1e293b 60%, #090d16 100%)',
      accent: '#fbbf24',
      tagline: '破曉重生・告別暗影迎向晨光',
    };
  }
  if (state.flags.entered_politics && !state.flags.corrupt_politician) {
    return {
      key: 'politics_clean',
      bgGradient: 'radial-gradient(circle at 50% 35%, #312e81 0%, #1e1b4b 55%, #090d16 100%)',
      accent: '#c084fc',
      tagline: '清廉殿堂・以公心守護眾人',
    };
  }
  if (career?.domain === 'medical') {
    return {
      key: 'medical',
      bgGradient: 'radial-gradient(circle at 50% 40%, #065f46 0%, #0f172a 65%, #020617 100%)',
      accent: '#34d399',
      tagline: '白袍微光・守護生命的每一次脈動',
    };
  }
  if (career?.domain === 'tech') {
    return {
      key: 'tech',
      bgGradient: 'radial-gradient(circle at 50% 40%, #0c4a6e 0%, #0f172a 65%, #020617 100%)',
      accent: '#38bdf8',
      tagline: '星河代碼・以創新改寫未來軌跡',
    };
  }
  if (career?.domain === 'biz') {
    return {
      key: 'biz',
      bgGradient: 'radial-gradient(circle at 50% 45%, #78350f 0%, #1e293b 65%, #020617 100%)',
      accent: '#fbbf24',
      tagline: '城光流轉・商海沉浮終見繁華',
    };
  }
  if (career?.domain === 'creative') {
    return {
      key: 'creative',
      bgGradient: 'radial-gradient(circle at 50% 40%, #831843 0%, #1e1b4b 65%, #090d16 100%)',
      accent: '#f472b6',
      tagline: '光影成詩・用作品為時代留聲',
    };
  }
  if (career?.domain === 'trades') {
    return {
      key: 'trades',
      bgGradient: 'radial-gradient(circle at 50% 50%, #7c2d12 0%, #1c1917 65%, #090d16 100%)',
      accent: '#fb923c',
      tagline: '匠心雙手・一磚一瓦築起踏實人生',
    };
  }
  if (state.flags.married || state.flags.same_sex_partner) {
    return {
      key: 'family_love',
      bgGradient: 'radial-gradient(circle at 50% 55%, #9d174d 0%, #312e81 55%, #0f172a 100%)',
      accent: '#fda4af',
      tagline: state.flags.same_sex_partner
        ? '彩虹與共・跨越偏見相守一生'
        : '暖燈長明・與摯愛並肩走過四季',
    };
  }
  return {
    key: 'peaceful_single',
    bgGradient: 'radial-gradient(circle at 50% 45%, #0f766e 0%, #0f172a 65%, #020617 100%)',
    accent: '#2dd4bf',
    tagline: '海風自在・獨行亦有滿天星辰',
  };
}

const ThemeArtwork: React.FC<{ theme: ThemeKey; accent: string }> = ({ theme, accent }) => {
  switch (theme) {
    case 'dark_prison':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <rect x="0" y="0" width="320" height="140" fill="none" />
          <circle cx="95" cy="45" r="46" fill="#ef4444" opacity="0.22" className="anim-siren-l" />
          <circle cx="225" cy="45" r="46" fill="#3b82f6" opacity="0.22" className="anim-siren-r" />
          {[60, 100, 140, 180, 220, 260].map((x) => (
            <line
              key={x}
              x1={x}
              y1="10"
              x2={x}
              y2="130"
              stroke="#94a3b8"
              strokeWidth="4"
              opacity="0.55"
              className="anim-bar-drop"
            />
          ))}
          <path d="M40 120 Q160 90 280 120" stroke={accent} strokeWidth="2" fill="none" opacity="0.7" />
        </svg>
      );
    case 'redemption':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <circle cx="160" cy="112" r="44" fill={accent} opacity="0.85" className="anim-sun-rise" />
          <path d="M20 112 L300 112" stroke="#fde68a" strokeWidth="2" opacity="0.8" />
          <path d="M110 72 L145 58 M175 58 L210 72" stroke="#f8fafc" strokeWidth="3" strokeDasharray="6 4" className="anim-chain-break" />
          <circle cx="160" cy="52" r="10" fill="#fef08a" opacity="0.9" className="anim-pulse-glow" />
        </svg>
      );
    case 'politics_clean':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <path d="M160 22 L160 112 M100 50 L220 50" stroke={accent} strokeWidth="3.5" strokeLinecap="round" className="anim-scale-tilt" />
          <path d="M100 50 L82 86 L118 86 Z" fill="none" stroke="#e9d5ff" strokeWidth="2.5" />
          <path d="M220 50 L202 86 L238 86 Z" fill="none" stroke="#e9d5ff" strokeWidth="2.5" />
          <rect x="125" y="112" width="70" height="8" rx="4" fill={accent} />
          <circle cx="160" cy="22" r="7" fill="#fde047" className="anim-pulse-glow" />
        </svg>
      );
    case 'medical':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <path
            d="M15 78 L90 78 L110 40 L132 108 L156 26 L178 96 L198 78 L305 78"
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="anim-ecg-line"
          />
          <rect x="152" y="10" width="16" height="4" rx="2" fill="#a7f3d0" opacity="0.8" />
        </svg>
      );
    case 'tech':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <circle cx="160" cy="70" r="46" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="8 6" className="anim-spin-slow" />
          <circle cx="160" cy="70" r="28" fill="none" stroke="#7dd3fc" strokeWidth="2" strokeDasharray="4 5" className="anim-spin-rev" />
          {[
            [60, 40],
            [260, 40],
            [70, 105],
            [250, 105],
            [160, 70],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <line x1={cx} y1={cy} x2="160" y2="70" stroke={accent} strokeWidth="1.5" opacity="0.55" />
              <circle cx={cx} cy={cy} r="5" fill="#e0f2fe" className="anim-pulse-glow" />
            </g>
          ))}
        </svg>
      );
    case 'biz':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          {[40, 80, 120, 165, 210, 250].map((x, idx) => {
            const h = [42, 66, 54, 92, 74, 58][idx];
            return (
              <rect
                key={x}
                x={x}
                y={122 - h}
                width="28"
                height={h}
                rx="3"
                fill="#1e293b"
                stroke={accent}
                strokeWidth="1.8"
                className="anim-bar-rise"
              />
            );
          })}
          <path
            d="M35 104 L105 78 L160 64 L225 38 L285 22"
            fill="none"
            stroke="#fde047"
            strokeWidth="3"
            strokeLinecap="round"
            className="anim-ecg-line"
          />
        </svg>
      );
    case 'creative':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <path d="M40 95 Q110 20 160 70 T280 45" fill="none" stroke={accent} strokeWidth="4" className="anim-ecg-line" />
          <path d="M50 112 Q140 50 190 92 T290 68" fill="none" stroke="#c084fc" strokeWidth="2.5" opacity="0.8" className="anim-ecg-line" />
          <circle cx="95" cy="48" r="10" fill="#fbcfe8" opacity="0.85" className="anim-float" />
          <circle cx="220" cy="42" r="14" fill={accent} opacity="0.6" className="anim-float" />
          <circle cx="165" cy="96" r="8" fill="#fde68a" opacity="0.85" className="anim-pulse-glow" />
        </svg>
      );
    case 'trades':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <circle cx="160" cy="70" r="34" fill="none" stroke={accent} strokeWidth="8" strokeDasharray="12 8" className="anim-spin-slow" />
          <circle cx="160" cy="70" r="14" fill="#fed7aa" />
          <path d="M85 112 L235 112" stroke="#fdba74" strokeWidth="3" strokeLinecap="round" />
          <circle cx="110" cy="42" r="4" fill="#fef08a" className="anim-float" />
          <circle cx="215" cy="36" r="5" fill="#fde047" className="anim-float" />
        </svg>
      );
    case 'family_love':
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <circle cx="160" cy="88" r="38" fill="#fb7185" opacity="0.35" className="anim-sun-rise" />
          <path
            d="M160 102 C160 102 114 74 114 48 C114 34 126 24 139 24 C148 24 156 30 160 37 C164 30 172 24 181 24 C194 24 206 34 206 48 C206 74 160 102 160 102 Z"
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            className="anim-ecg-line"
          />
          <path d="M35 118 Q160 102 285 118" stroke="#fbcfe8" strokeWidth="2" fill="none" opacity="0.7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 140" className="ending-anim-svg" aria-hidden="true">
          <path d="M128 88 L162 28 L192 88 Z" fill={accent} opacity="0.82" className="anim-float" />
          <path d="M112 94 L208 94 L194 108 L126 108 Z" fill="#e2e8f0" opacity="0.9" className="anim-float" />
          <path d="M25 116 Q90 104 160 116 T295 116" fill="none" stroke="#5eead4" strokeWidth="2.5" opacity="0.75" />
          <circle cx="72" cy="34" r="3" fill="#fef08a" className="anim-pulse-glow" />
          <circle cx="248" cy="28" r="4" fill="#fef08a" className="anim-pulse-glow" />
          <circle cx="215" cy="52" r="2.5" fill="#fff" className="anim-pulse-glow" />
        </svg>
      );
  }
};

export const EndingAnimation: React.FC<Props> = ({ state, ending, onComplete }) => {
  const [elapsed, setElapsed] = useState(0);

  const theme = useMemo(() => resolveTheme(state, ending), [state, ending]);
  const career = useMemo(
    () => (state.careerId ? CAREERS.find((c) => c.id === state.careerId) : null),
    [state.careerId],
  );
  const topCompanions = useMemo(() => {
    return (Object.keys(COMPANION_META) as CompanionId[])
      .filter((cid) => state.companions[cid] > 0)
      .sort((a, b) => state.companions[b] - state.companions[a])
      .slice(0, 3)
      .map((cid) => COMPANION_META[cid].name);
  }, [state.companions]);

  useEffect(() => {
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const ms = now - start;
      setElapsed(Math.min(ms, DURATION_MS));
      if (ms >= DURATION_MS) {
        onComplete();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const progress = Math.min(100, (elapsed / DURATION_MS) * 100);
  const beat: 1 | 2 | 3 = elapsed < 1500 ? 1 : elapsed < 3100 ? 2 : 3;
  const rollingAge = Math.min(
    state.age,
    Math.round(6 + ((state.age - 6) * Math.min(elapsed, 1500)) / 1500),
  );

  return (
    <div
      className="ending-anim-backdrop"
      style={{ background: theme.bgGradient }}
      role="dialog"
      aria-label="人生結局總結動畫"
    >
      <div className="ending-anim-stage">
        <div className="ending-anim-top-bar">
          <span className="ending-anim-tag" style={{ borderColor: theme.accent, color: theme.accent }}>
            {theme.tagline}
          </span>
          <button type="button" className="ending-anim-skip" onClick={onComplete}>
            略過動畫 →
          </button>
        </div>

        <div className="ending-anim-visual">
          <ThemeArtwork theme={theme.key} accent={theme.accent} />
        </div>

        <div className="ending-anim-caption">
          {beat === 1 && (
            <div className="anim-fade-up" key="beat-1">
              <div className="ending-anim-age" style={{ color: theme.accent }}>
                {rollingAge} 歲
              </div>
              <h2>{state.playerName} 的人生膠捲</h2>
              <p>歷經 {state.history.length} 次關鍵十字路口，歲月悄然流轉……</p>
            </div>
          )}

          {beat === 2 && (
            <div className="anim-fade-up" key="beat-2">
              <div className="ending-anim-meta" style={{ color: theme.accent }}>
                {career ? `職涯印記・${career.name}` : '命運軌跡・獨一無二'}
              </div>
              <h2>
                {topCompanions.length > 0
                  ? `一路同行：${topCompanions.join('、')}`
                  : '獨自走過風雨與人海'}
              </h2>
              <p>
                學識 {state.stats.skill} ・ 聲望 {state.stats.rep} ・ 健康 {state.stats.hp}
              </p>
            </div>
          )}

          {beat === 3 && (
            <div className="anim-zoom-in" key="beat-3">
              <span className={`cat-pill cat-${ending.category}`}>{ending.category}結局</span>
              <h1 style={{ color: theme.accent }}>{ending.title}</h1>
              <p className="ending-anim-sub">{ending.subtitle}</p>
            </div>
          )}
        </div>

        <div className="ending-anim-progress-track">
          <div
            className="ending-anim-progress-fill"
            style={{ width: `${progress}%`, backgroundColor: theme.accent }}
          />
        </div>
      </div>
    </div>
  );
};
