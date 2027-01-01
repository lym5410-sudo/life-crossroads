import React, { useState } from 'react';
import { Award, BookOpen, Briefcase, Lock, X } from 'lucide-react';
import { CAREERS, CAREER_DOMAINS } from '../data/careers';
import { ACHIEVEMENTS, ENDINGS } from '../data/endings';
import type { CareerDomain, MetaSave } from '../types/game';

interface Props {
  meta: MetaSave;
  onClose: () => void;
}

export const GalleryModal: React.FC<Props> = ({ meta, onClose }) => {
  const [tab, setTab] = useState<'endings' | 'achievements' | 'careers'>('endings');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>人生收集圖鑑</h2>
            <p className="muted-text">
              結局 {meta.unlockedEndings.length}/{ENDINGS.length}・成就{' '}
              {meta.unlockedAchievements.length}/{ACHIEVEMENTS.length}・職業{' '}
              {meta.unlockedCareers.length}/{CAREERS.length}
            </p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="關閉圖鑑">
            <X size={20} />
          </button>
        </div>

        <div className="gallery-tabs">
          <button
            type="button"
            className={`hud-btn ${tab === 'endings' ? 'active' : ''}`}
            onClick={() => setTab('endings')}
          >
            <BookOpen size={15} /> 結局 ({meta.unlockedEndings.length}/{ENDINGS.length})
          </button>
          <button
            type="button"
            className={`hud-btn ${tab === 'achievements' ? 'active' : ''}`}
            onClick={() => setTab('achievements')}
          >
            <Award size={15} /> 成就 ({meta.unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </button>
          <button
            type="button"
            className={`hud-btn ${tab === 'careers' ? 'active' : ''}`}
            onClick={() => setTab('careers')}
          >
            <Briefcase size={15} /> 職業 ({meta.unlockedCareers.length}/{CAREERS.length})
          </button>
        </div>

        <div className="modal-body">
          {tab === 'endings' && (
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
          )}

          {tab === 'achievements' && (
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
          )}

          {tab === 'careers' && (
            <div className="gallery-careers-wrap">
              {(Object.keys(CAREER_DOMAINS) as CareerDomain[]).map((dom) => {
                const list = CAREERS.filter((c) => c.domain === dom);
                return (
                  <section key={dom} className="gallery-section">
                    <h3>
                      {CAREER_DOMAINS[dom].icon} {CAREER_DOMAINS[dom].label}
                    </h3>
                    <div className="gallery-grid">
                      {list.map((c) => {
                        const unlocked = meta.unlockedCareers.includes(c.id);
                        return (
                          <div
                            key={c.id}
                            className={`gallery-item ${unlocked ? 'unlocked' : 'locked'}`}
                          >
                            <div className="gallery-item-top">
                              <span className="muted-text">
                                NT${c.salary.toLocaleString()}
                              </span>
                              {!unlocked && <Lock size={13} />}
                            </div>
                            <h4>{unlocked ? c.name : '未任職過'}</h4>
                            <p>{unlocked ? c.desc : '達到學歷與能力門檻後可應徵解鎖'}</p>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
