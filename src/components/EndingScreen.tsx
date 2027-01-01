import React, { useCallback, useState } from 'react';
import { Award, BookOpen, Clock, Film, RotateCcw } from 'lucide-react';
import { ACHIEVEMENTS, ENDINGS, composeCausalEpilogue } from '../data/endings';
import { STAT_META } from '../data/metadata';
import type { GameState, StatKey } from '../types/game';
import { EndingAnimation } from './EndingAnimation';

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
  const [showAnimation, setShowAnimation] = useState(true);
  const [showLog, setShowLog] = useState(false);
  const ending = ENDINGS.find((e) => e.id === state.endingId) ?? ENDINGS[0];
  const causalText = composeCausalEpilogue(ending, state);
  const unlockedAchs = ACHIEVEMENTS.filter((a) =>
    state.newlyUnlockedAchievements.includes(a.id),
  );
  const handleAnimComplete = useCallback(() => setShowAnimation(false), []);

  if (showAnimation) {
    return (
      <EndingAnimation
        state={state}
        ending={ending}
        onComplete={handleAnimComplete}
      />
    );
  }

  return (
    <div
      className="ending-screen"
      style={{ backgroundImage: `url(./art/seaside.jpg)` }}
    >
      <div className="ending-overlay" />
      <div className="ending-card">
        <div className="ending-header">
          <span className={`cat-pill cat-${ending.category}`}>
            {ending.category}結局（{ENDINGS.length} 種結局之一）
          </span>
          <h1>{ending.title}</h1>
          <p className="ending-subtitle">{ending.subtitle}</p>
        </div>

        <div className="ending-epilogue">
          <p className="ending-desc">{ending.description}</p>
          <blockquote style={{ whiteSpace: 'pre-line' }}>{causalText}</blockquote>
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

        {unlockedAchs.length > 0 && (
          <div className="ending-rewards">
            <div className="ending-ach-list">
              <h4>
                <Award size={18} /> 本輪達成里程碑
              </h4>
              <div className="ending-ach-chips">
                {unlockedAchs.map((ach) => (
                  <span key={ach.id} className="ending-ach-chip">
                    {ach.icon} {ach.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        <div>
          <button
            type="button"
            className="btn-secondary"
            style={{ width: '100%' }}
            onClick={() => setShowLog((v) => !v)}
          >
            <Clock size={18} />{' '}
            {showLog
              ? '收合本輪人生因果軌跡'
              : `展開本輪人生因果軌跡（共 ${state.history.length} 筆選擇）`}
          </button>
          {showLog && (
            <div
              className="timeline-list"
              style={{ marginTop: 12, maxHeight: 240, overflowY: 'auto' }}
            >
              {state.history.map((h, idx) => (
                <div key={`${h.nodeId}-${idx}`} className="timeline-item">
                  <div className="timeline-age">{h.age}歲</div>
                  <div className="timeline-content">
                    <strong>{h.choiceLabel}</strong>
                    <span>
                      {h.stageLabel}・{h.summary}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="ending-actions">
          <button type="button" className="btn-primary" onClick={onRestart}>
            <RotateCcw size={20} /> 重新體驗一段新人生
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setShowAnimation(true)}
          >
            <Film size={20} /> 重播 5 秒結局動畫
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenGallery}>
            <BookOpen size={20} /> 查看人生收集圖鑑
          </button>
        </div>
      </div>
    </div>
  );
};
