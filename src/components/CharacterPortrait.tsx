import React, { useEffect, useState } from 'react';
import type { GameState, Gender, PortraitId } from '../types/game';

interface Props {
  portrait: PortraitId;
  speaker: string;
  state?: GameState;
}

export function getProtagonistPortraitInfo(
  gender: Gender,
  age: number,
  shadow: number,
  flags: Record<string, boolean | string | number>,
): { src: string; badge: string; filter?: string; borderColor: string } {
  const g = gender === 'female' ? 'f' : 'm';

  if (age >= 58) {
    if (gender === 'female') {
      return {
        src: './art/portraits/hero_f_elder.jpg',
        badge: '銀髮晚年',
        borderColor: '#fbbf24',
      };
    }
    return {
      src: './art/portraits/hero_m_adult.jpg',
      badge: '銀髮晚年',
      filter: 'grayscale(0.38) sepia(0.22) brightness(1.04)',
      borderColor: '#fbbf24',
    };
  }

  const isRebel =
    !flags.redeemed &&
    (shadow >= 38 || Boolean(flags.temple_89) || Boolean(flags.gang_boss_path));

  if (isRebel) {
    return {
      src: `./art/portraits/hero_${g}_rebel.jpg`,
      badge: '暗影叛逆',
      borderColor: '#f43f5e',
    };
  }

  if (age >= 23) {
    return {
      src: `./art/portraits/hero_${g}_adult.jpg`,
      badge: flags.redeemed ? '浪子回頭' : '成熟社會人',
      borderColor: flags.redeemed ? '#f59e0b' : '#38bdf8',
    };
  }

  return {
    src: `./art/portraits/hero_${g}_young.jpg`,
    badge: '青春年少',
    borderColor: '#38bdf8',
  };
}

const NPC_THEMES: Record<
  Exclude<PortraitId, 'none' | 'protagonist'>,
  { primary: string; secondary: string; badge: string }
> = {
  su_yuqing: { primary: '#f472b6', secondary: '#db2777', badge: '蘇語晴' },
  zhou_zixuan: { primary: '#60a5fa', secondary: '#2563eb', badge: '周子軒' },
  teacher_chen: { primary: '#2dd4bf', secondary: '#0f766e', badge: '陳老師' },
  brother_hao: { primary: '#f87171', secondary: '#b91c1c', badge: '阿豪哥' },
  senpai_wu: { primary: '#a78bfa', secondary: '#6d28d9', badge: '吳前輩' },
  police: { primary: '#94a3b8', secondary: '#334155', badge: '執法司法' },
};

export const CharacterPortrait: React.FC<Props> = ({ portrait, speaker, state }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [portrait]);

  if (portrait === 'none') return null;

  if (portrait === 'protagonist' && state) {
    const info = getProtagonistPortraitInfo(
      state.gender,
      state.age,
      state.stats.shadow,
      state.flags,
    );
    return (
      <div className="vn-hero-card" style={{ borderColor: info.borderColor }}>
        <img
          src={info.src}
          alt={state.playerName}
          style={info.filter ? { filter: info.filter } : undefined}
        />
        <div className="vn-hero-card-tag" style={{ backgroundColor: info.borderColor }}>
          {state.playerName}・{info.badge}
        </div>
      </div>
    );
  }

  const npcKey = portrait === 'protagonist' ? 'su_yuqing' : portrait;
  const theme = NPC_THEMES[npcKey];
  const npcImgSrc = `./art/portraits/npc_${npcKey}.jpg`;

  if (!imgFailed) {
    return (
      <div className="vn-hero-card" style={{ borderColor: theme.primary }}>
        <img
          src={npcImgSrc}
          alt={speaker}
          onError={() => setImgFailed(true)}
        />
        <div className="vn-hero-card-tag" style={{ backgroundColor: theme.primary }}>
          {theme.badge}
        </div>
      </div>
    );
  }

  return (
    <div className="vn-portrait" aria-label={speaker}>
      <div
        className="vn-portrait-glow"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${theme.primary}38, transparent 70%)`,
        }}
      />
      <svg viewBox="0 0 220 280" className="vn-portrait-svg">
        <defs>
          <linearGradient id={`grad-${npcKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.primary} stopOpacity="0.92" />
            <stop offset="100%" stopColor={theme.secondary} stopOpacity="0.96" />
          </linearGradient>
        </defs>
        <path
          d="M42 280 C44 218, 68 188, 110 188 C152 188, 176 218, 178 280 Z"
          fill={`url(#grad-${npcKey})`}
          opacity="0.9"
        />
        {npcKey === 'teacher_chen' || npcKey === 'senpai_wu' || npcKey === 'police' ? (
          <path d="M90 190 L110 232 L130 190 Z" fill="#f8fafc" opacity="0.85" />
        ) : null}
        <circle cx="110" cy="112" r="46" fill={`url(#grad-${npcKey})`} />
        {npcKey === 'su_yuqing' && (
          <path
            d="M60 112 C60 60, 160 60, 160 112 C160 152, 170 186, 152 198 L142 154 C142 125, 78 125, 78 154 L68 198 C50 186, 60 152, 60 112 Z"
            fill={theme.secondary}
            opacity="0.95"
          />
        )}
        {npcKey === 'brother_hao' && (
          <>
            <path d="M70 90 L86 64 L110 74 L136 62 L152 90 Z" fill="#7f1d1d" opacity="0.9" />
            <circle cx="110" cy="206" r="6" fill="#fde047" opacity="0.85" />
          </>
        )}
        {npcKey === 'police' && (
          <path d="M64 82 L156 82 L148 56 L72 56 Z" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
        )}
      </svg>
      <div className="vn-portrait-tag" style={{ borderColor: theme.primary }}>
        {theme.badge}
      </div>
    </div>
  );
};
