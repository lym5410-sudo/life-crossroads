import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  ChevronRight,
  Clock,
  Home,
  Lock,
  ShieldAlert,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { COMPANION_META, ITEM_META, SKILL_META, STAT_META } from '../data/metadata';
import type {
  CompanionId,
  GameState,
  SceneBg,
  StatKey,
  StoryChoice,
  StoryNode,
} from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';

interface Props {
  state: GameState;
  node: StoryNode;
  onChoose: (choice: StoryChoice) => void;
  onReturnTitle: () => void;
}

const BG_MAP: Record<SceneBg, string> = {
  bedroom: './art/seaside.jpg',
  classroom: './art/classroom.jpg',
  alley: './art/alley.jpg',
  temple: './art/temple.jpg',
  court: './art/court.jpg',
  office: './art/office.jpg',
  hospital: './art/office.jpg',
  seaside: './art/seaside.jpg',
};

export const VisualNovelStage: React.FC<Props> = ({
  state,
  node,
  onChoose,
  onReturnTitle,
}) => {
  const fullText = typeof node.text === 'function' ? node.text(state) : node.text;
  const [displayedLen, setDisplayedLen] = useState(0);
  const [drawer, setDrawer] = useState<'none' | 'profile' | 'history'>('none');

  useEffect(() => {
    setDisplayedLen(0);
  }, [node.id]);

  useEffect(() => {
    if (displayedLen >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setDisplayedLen((prev) => Math.min(fullText.length, prev + 2));
    }, 22);
    return () => window.clearTimeout(timer);
  }, [displayedLen, fullText]);

  const isTyping = displayedLen < fullText.length;

  const visibleChoices = node.choices.filter(
    (c) => !(c.hideWhenLocked && c.condition && !c.condition(state)),
  );

  return (
    <div
      className={`vn-stage mood-${node.mood ?? 'calm'}`}
      style={{ backgroundImage: `url(${BG_MAP[node.bg]})` }}
    >
      <div className="vn-vignette" />

      {/* 頂部狀態欄 */}
      <header className="vn-hud">
        <div className="vn-stage-badge">
          <span className="vn-player-name">{state.playerName}</span>
          <span className="vn-stage-label">{node.stageLabel}</span>
        </div>

        <div className="vn-stats-row">
          {(['skill', 'hp', 'rep', 'shadow', 'cash'] as StatKey[]).map((key) => {
            const meta = STAT_META[key];
            const val = state.stats[key];
            const displayVal =
              key === 'cash' ? `NT$${val.toLocaleString()}` : `${val}`;
            return (
              <div key={key} className="stat-pill" title={meta.label}>
                <span
                  className="stat-dot"
                  style={{ backgroundColor: meta.color }}
                />
                <span className="stat-name">{meta.short}</span>
                <strong className={key === 'shadow' && val >= 50 ? 'text-danger' : ''}>
                  {displayVal}
                </strong>
              </div>
            );
          })}
        </div>

        <div className="vn-hud-actions">
          <button
            type="button"
            className={`hud-btn ${drawer === 'profile' ? 'active' : ''}`}
            onClick={() => setDrawer((d) => (d === 'profile' ? 'none' : 'profile'))}
          >
            <Users size={16} /> 檔案
          </button>
          <button
            type="button"
            className={`hud-btn ${drawer === 'history' ? 'active' : ''}`}
            onClick={() => setDrawer((d) => (d === 'history' ? 'none' : 'history'))}
          >
            <Clock size={16} /> 履歷
          </button>
          <button
            type="button"
            className="hud-btn"
            onClick={onReturnTitle}
            title="回到標題畫面"
          >
            <Home size={16} />
          </button>
        </div>
      </header>

      {/* 角色立繪區 */}
      <div className="vn-character-area">
        <CharacterPortrait portrait={node.portrait} speaker={node.speaker} />
      </div>

      {/* 底部視覺小說對話框與選項 */}
      <main className="vn-dialogue-wrapper">
        <div
          className="vn-dialogue-box"
          onClick={() => {
            if (isTyping) setDisplayedLen(fullText.length);
          }}
        >
          <div className="vn-speaker-plate">{node.speaker}</div>
          <p className="vn-dialogue-text">
            {fullText.slice(0, displayedLen)}
            {isTyping && <span className="vn-cursor">▌</span>}
          </p>
          {isTyping && (
            <div className="vn-skip-hint">點擊對話框快速顯示全文</div>
          )}
        </div>

        <div className="vn-choices-list">
          {visibleChoices.map((choice) => {
            const locked = choice.condition ? !choice.condition(state) : false;
            return (
              <button
                key={choice.id}
                type="button"
                disabled={locked}
                className={`vn-choice-btn ${locked ? 'locked' : ''}`}
                onClick={() => {
                  if (isTyping) {
                    setDisplayedLen(fullText.length);
                    return;
                  }
                  onChoose(choice);
                }}
              >
                <div className="vn-choice-main">
                  {choice.tag && (
                    <span className={`choice-tag tag-${choice.tag}`}>
                      {choice.tag}
                    </span>
                  )}
                  <span className="vn-choice-label">{choice.label}</span>
                </div>
                <div className="vn-choice-sub">
                  {locked ? (
                    <span className="locked-reason">
                      <Lock size={13} /> {choice.lockedReason || '條件未達成'}
                    </span>
                  ) : (
                    choice.hint && <span className="choice-hint">{choice.hint}</span>
                  )}
                  {!locked && <ChevronRight size={16} className="choice-arrow" />}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      {/* 側邊抽屜：角色檔案 / 人生履歷 */}
      {drawer !== 'none' && (
        <aside className="vn-drawer">
          <div className="vn-drawer-header">
            <h3>{drawer === 'profile' ? '角色檔案與人際關係' : '人生抉擇時間軸'}</h3>
            <button
              type="button"
              className="icon-btn"
              onClick={() => setDrawer('none')}
            >
              <X size={18} />
            </button>
          </div>

          {drawer === 'profile' ? (
            <div className="vn-drawer-body">
              <section className="drawer-section">
                <h4>
                  <Users size={15} /> 關鍵夥伴好感度
                </h4>
                {(Object.keys(COMPANION_META) as CompanionId[]).map((cid) => {
                  const cm = COMPANION_META[cid];
                  const val = state.companions[cid];
                  return (
                    <div key={cid} className="companion-row">
                      <div className="companion-info">
                        <strong>{cm.name}</strong>
                        <span>{cm.role}</span>
                      </div>
                      <div className="companion-score">
                        <span style={{ color: val >= 0 ? cm.accent : '#ef4444' }}>
                          {val > 0 ? `+${val}` : val}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </section>

              <section className="drawer-section">
                <h4>
                  <Sparkles size={15} /> 已習得特質與技能 ({state.skills.length})
                </h4>
                {state.skills.length === 0 ? (
                  <p className="muted-text">尚未習得特殊技能</p>
                ) : (
                  <div className="chip-list">
                    {state.skills.map((sid) => (
                      <div key={sid} className="info-chip" title={SKILL_META[sid].desc}>
                        <strong>{SKILL_META[sid].name}</strong>
                        <span>{SKILL_META[sid].desc}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="drawer-section">
                <h4>
                  <Briefcase size={15} /> 關鍵物品與紀錄 ({state.items.length})
                </h4>
                {state.items.length === 0 ? (
                  <p className="muted-text">目前無特殊物品</p>
                ) : (
                  <div className="chip-list">
                    {state.items.map((iid) => {
                      const item = ITEM_META[iid];
                      return (
                        <div
                          key={iid}
                          className={`info-chip ${item.isNegative ? 'negative' : ''}`}
                        >
                          <strong>
                            {item.isNegative && <ShieldAlert size={13} />} {item.name}
                          </strong>
                          <span>{item.desc}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            </div>
          ) : (
            <div className="vn-drawer-body">
              {state.history.length === 0 ? (
                <p className="muted-text">你的人生旅程正要開始。</p>
              ) : (
                <div className="timeline-list">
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
          )}
        </aside>
      )}
    </div>
  );
};
