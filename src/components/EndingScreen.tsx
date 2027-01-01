import React from 'react';
import { Award, BookOpen, RotateCcw, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, ENDINGS } from '../data/endings';
import { STAT_META } from '../data/metadata';
import type { GameState, StatKey } from '../types/game';

interface Props {
  state: GameState;
  onRestart: () => void;
  onOpenGallery: () => void;
}

export const EndingScreen: React.FC<Props> = ({
  state,
  onRestart,
  onOpenGallery,
}) => {
  const ending = ENDINGS.find((e) => e.id === state.endingId) ?? ENDINGS[0];
  const unlockedAchs = ACHIEVEMENTS.filter((a) =>
    state.newlyUnlockedAchievements.includes(a.id),
  );

  return (
    <div
      className="ending-screen"
      style={{ backgroundImage: `url(./art/seaside.jpg)` }}
    >
      <div className="ending-overlay" />
      <div className="ending-card">
        <div className="ending-header">
          <span className={`cat-pill cat-${ending.category}`}>
            {ending.category}結局
          </span>
          <h1>{ending.title}</h1>
          <p className="ending-subtitle">{ending.subtitle}</p>
        </div>

        <div className="ending-epilogue">
          <p className="ending-desc">{ending.description}</p>
          <blockquote>{ending.epilogue}</blockquote>
        </div>

        <div className="ending-stats-grid">
          {(['skill', 'hp', 'rep', 'shadow', 'cash'] as StatKey[]).map((key) => {
            const meta = STAT_META[key];
            const val = state.stats[key];
            return (
              <div key={key} className="ending-stat-box">
                <span>{meta.label}</span>
                <strong style={{ color: meta.color }}>
                  {key === 'cash' ? `NT$${val.toLocaleString()}` : val}
                </strong>
              </div>
            );
          })}
        </div>

        <div className="ending-rewards">
          <div className="karma-reward">
            <Sparkles size={18} />
            <span>
              獲得前世記憶點數：<strong>+{ending.karmaReward} pt</strong>（可用於二周目解鎖天賦）
            </span>
          </div>

          {unlockedAchs.length > 0 && (
            <div className="ending-ach-list">
              <h4>
                <Award size={16} /> 本輪達成成就
              </h4>
              <div className="ending-ach-chips">
                {unlockedAchs.map((ach) => (
                  <span key={ach.id} className="ending-ach-chip">
                    {ach.icon} {ach.title}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="ending-actions">
          <button type="button" className="btn-primary" onClick={onRestart}>
            <RotateCcw size={18} /> 回到標題（開啟二周目）
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenGallery}>
            <BookOpen size={18} /> 查看結局圖鑑
          </button>
        </div>
      </div>
    </div>
  );
};
