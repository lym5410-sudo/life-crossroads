import React, { useEffect, useState } from 'react';
import { CAREERS } from '../data/careers';
import type { CareerDomain, GameState, Gender, PortraitId } from '../types/game';

interface Props {
  portrait: PortraitId;
  speaker: string;
  state?: GameState;
}

const DOMAIN_STYLE: Record<CareerDomain, { label: string; color: string }> = {
  tech: { label: '科技工程', color: '#38bdf8' },
  medical: { label: '白袍醫療', color: '#34d399' },
  law_pol: { label: '法政殿堂', color: '#a78bfa' },
  biz: { label: '商海金融', color: '#fbbf24' },
  creative: { label: '文創光影', color: '#f472b6' },
  trades: { label: '匠心技職', color: '#fb923c' },
  public: { label: '公職紀律', color: '#2dd4bf' },
  shadow: { label: '暗影街頭', color: '#f43f5e' },
};

export function getProtagonistPortraitInfo(
  gender: Gender,
  age: number,
  shadow: number,
  flags: Record<string, boolean | string | number>,
  careerId?: string | null,
  hp?: number,
): { src: string; badge: string; subBadge?: string; filter?: string; borderColor: string } {
  const g = gender === 'female' ? 'f' : 'm';
  const career = careerId ? CAREERS.find((c) => c.id === careerId) : null;
  const domStyle = career ? DOMAIN_STYLE[career.domain] : null;

  const statusTags: string[] = [];
  if (flags.entered_politics) statusTags.push('從政');
  if (flags.married) statusTags.push('已婚');
  if (flags.divorced) statusTags.push('離異');
  if (hp !== undefined && hp <= 30) statusTags.push('身心俱疲');

  const subBadge = career
    ? `${career.name}${statusTags.length ? `・${statusTags.join('/')}` : ''}`
    : statusTags.join('・') || undefined;

  if (age >= 58) {
    return {
      src: gender === 'female' ? './art/portraits/hero_f_elder.jpg' : './art/portraits/hero_m_adult.jpg',
      badge: '銀髮晚年',
      subBadge,
      filter: gender === 'male' ? 'grayscale(0.38) sepia(0.22) brightness(1.04)' : undefined,
      borderColor: '#fbbf24',
    };
  }

  const isRebel =
    !flags.redeemed &&
    (shadow >= 38 || Boolean(flags.temple_89) || Boolean(flags.gang_boss_path) || career?.domain === 'shadow');

  if (isRebel) {
    return {
      src: `./art/portraits/hero_${g}_rebel.jpg`,
      badge: career?.domain === 'shadow' ? '街頭暗影' : '暗影叛逆',
      subBadge,
      filter: hp !== undefined && hp <= 30 ? 'contrast(1.1) brightness(0.88)' : undefined,
      borderColor: '#f43f5e',
    };
  }

  if (age >= 22) {
    return {
      src: `./art/portraits/hero_${g}_adult.jpg`,
      badge: flags.redeemed ? '浪子回頭' : domStyle ? domStyle.label : '成熟社會人',
      subBadge,
      filter: hp !== undefined && hp <= 30 ? 'saturate(0.75) brightness(0.92)' : undefined,
      borderColor: flags.redeemed ? '#f59e0b' : domStyle?.color ?? '#38bdf8',
    };
  }

  return {
    src: `./art/portraits/hero_${g}_young.jpg`,
    badge: age <= 12 ? '純真童年' : '青春年少',
    subBadge,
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
  lin_yuxuan: { primary: '#38bdf8', secondary: '#0284c7', badge: '林宇軒' },
  chen_siying: { primary: '#34d399', secondary: '#059669', badge: '陳思穎' },
  zhang_kaixiang: { primary: '#818cf8', secondary: '#4338ca', badge: '張凱翔' },
  xu_manling: { primary: '#fbbf24', secondary: '#d97706', badge: '許曼玲' },
  gao_zhiwei: { primary: '#fb923c', secondary: '#c2410c', badge: '高志偉' },
  ye_xinru: { primary: '#fb7185', secondary: '#be123c', badge: '葉心如' },
  wang_dehua: { primary: '#f59e0b', secondary: '#b45309', badge: '王師傅' },
  li_jiaying: { primary: '#6366f1', secondary: '#3730a3', badge: '李檢察官' },
  he_junhao: { primary: '#22d3ee', secondary: '#0e7490', badge: '何俊豪' },
  grandma_mei: { primary: '#f472b6', secondary: '#be185d', badge: '阿梅姨' },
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
      state.careerId,
      state.stats.hp,
    );
    return (
      <div className="vn-hero-card" style={{ borderColor: info.borderColor }}>
        <img
          src={info.src}
          alt={state.playerName}
          style={info.filter ? { filter: info.filter } : undefined}
        />
        <div className="vn-hero-card-tag" style={{ backgroundColor: info.borderColor }}>
          <div>{state.playerName}・{info.badge}</div>
          {info.subBadge && <small style={{ display: 'block', fontSize: '0.68rem', opacity: 0.9 }}>{info.subBadge}</small>}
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
