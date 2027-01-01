import React from 'react';
import type { PortraitId } from '../types/game';

interface Props {
  portrait: PortraitId;
  speaker: string;
}

const PORTRAIT_THEMES: Record<
  Exclude<PortraitId, 'none'>,
  { primary: string; secondary: string; badge: string }
> = {
  protagonist: { primary: '#38bdf8', secondary: '#0284c7', badge: '主角' },
  lin_qing: { primary: '#60a5fa', secondary: '#2563eb', badge: '青梅竹馬' },
  teacher_chen: { primary: '#2dd4bf', secondary: '#0f766e', badge: '師長' },
  brother_hao: { primary: '#f87171', secondary: '#b91c1c', badge: '街頭大哥' },
  senpai_wu: { primary: '#a78bfa', secondary: '#6d28d9', badge: '職場前輩' },
  police: { primary: '#94a3b8', secondary: '#334155', badge: '執法司法' },
};

export const CharacterPortrait: React.FC<Props> = ({ portrait, speaker }) => {
  if (portrait === 'none') return null;
  const theme = PORTRAIT_THEMES[portrait];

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
          <linearGradient id={`grad-${portrait}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.primary} stopOpacity="0.92" />
            <stop offset="100%" stopColor={theme.secondary} stopOpacity="0.96" />
          </linearGradient>
        </defs>
        {/* 身體輪廓 */}
        <path
          d="M42 280 C44 218, 68 188, 110 188 C152 188, 176 218, 178 280 Z"
          fill={`url(#grad-${portrait})`}
          opacity="0.9"
        />
        {/* 領口細節 */}
        {portrait === 'teacher_chen' || portrait === 'senpai_wu' || portrait === 'police' ? (
          <path d="M90 190 L110 232 L130 190 Z" fill="#f8fafc" opacity="0.85" />
        ) : null}
        {/* 頭部 */}
        <circle cx="110" cy="112" r="46" fill={`url(#grad-${portrait})`} />
        {/* 髮型／特徵裝飾 */}
        {portrait === 'lin_qing' && (
          <>
            <path
              d="M62 110 C62 62, 158 62, 158 110 C158 145, 168 176, 152 188 L142 152 C142 125, 78 125, 78 152 L68 188 C52 176, 62 145, 62 110 Z"
              fill={theme.secondary}
              opacity="0.95"
            />
            {/* 眼鏡框 */}
            <rect x="82" y="106" width="22" height="14" rx="4" fill="none" stroke="#e0f2fe" strokeWidth="2.5" />
            <rect x="116" y="106" width="22" height="14" rx="4" fill="none" stroke="#e0f2fe" strokeWidth="2.5" />
            <line x1="104" y1="113" x2="116" y2="113" stroke="#e0f2fe" strokeWidth="2" />
          </>
        )}
        {portrait === 'brother_hao' && (
          <>
            <path d="M70 90 L86 64 L110 74 L136 62 L152 90 Z" fill="#7f1d1d" opacity="0.9" />
            <circle cx="110" cy="206" r="6" fill="#fde047" opacity="0.85" />
          </>
        )}
        {portrait === 'police' && (
          <path d="M64 82 L156 82 L148 56 L72 56 Z" fill="#1e293b" stroke="#cbd5e1" strokeWidth="2" />
        )}
      </svg>
      <div className="vn-portrait-tag" style={{ borderColor: theme.primary }}>
        {theme.badge}
      </div>
    </div>
  );
};
