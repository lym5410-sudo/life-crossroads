import React from 'react';
import { Award, BookOpen, Lock, X } from 'lucide-react';
import { ACHIEVEMENTS, ENDINGS } from '../data/endings';
import type { MetaSave } from '../types/game';

interface Props {
  meta: MetaSave;
  onClose: () => void;
}

export const GalleryModal: React.FC<Props> = ({ meta, onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>結局與成就圖鑑</h2>
            <p className="muted-text">
              已解鎖結局 {meta.unlockedEndings.length} / {ENDINGS.length}・成就{' '}
              {meta.unlockedAchievements.length} / {ACHIEVEMENTS.length}
            </p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="關閉圖鑑">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <section className="gallery-section">
            <h3>
              <BookOpen size={16} /> 人生結局紀錄
            </h3>
            <div className="gallery-grid">
              {ENDINGS.map((end) => {
                const unlocked = meta.unlockedEndings.includes(end.id);
                return (
                  <div
                    key={end.id}
                    className={`gallery-item ${unlocked ? 'unlocked' : 'locked'}`}
                  >
                    <div className="gallery-item-top">
                      <span className={`cat-pill cat-${end.category}`}>{end.category}</span>
                      {!unlocked && <Lock size={14} />}
                    </div>
                    <h4>{unlocked ? end.title : '？？？'}</h4>
                    <p>{unlocked ? end.subtitle : '尚未解鎖此人生路線'}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="gallery-section">
            <h3>
              <Award size={16} /> 人生里程碑成就
            </h3>
            <div className="gallery-grid">
              {ACHIEVEMENTS.map((ach) => {
                const unlocked = meta.unlockedAchievements.includes(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`gallery-item ${unlocked ? 'unlocked' : 'locked'}`}
                  >
                    <div className="gallery-item-top">
                      <span className="ach-icon">{unlocked ? ach.icon : '🔒'}</span>
                    </div>
                    <h4>{ach.title}</h4>
                    <p>{ach.description}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
