import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  ChevronRight,
  Clock,
  Home,
  Lock,
  Music,
  ShieldAlert,
  Sparkles,
  Users,
  VolumeX,
  X,
} from 'lucide-react';
import { BGM_LABELS, bgmEngine, resolveBgmTrack } from '../audio/bgmEngine';
import { CAREERS, EDU_LABEL } from '../data/careers';
import {
  COMPANION_META,
  FAMILY_STRUCTURE_META,
  FAMILY_WEALTH_META,
  ITEM_META,
  PARENTING_STYLE_META,
  SKILL_META,
  STAT_META,
} from '../data/metadata';
import type {
  CareerDef,
  CompanionId,
  GameState,
  SceneBg,
  StatKey,
  StoryChoice,
  StoryNode,
} from '../types/game';
import { CareerSelectorPanel } from './CareerSelectorPanel';
import { CharacterPortrait, getProtagonistPortraitInfo } from './CharacterPortrait';

interface Props {
  state: GameState;
  node: StoryNode;
  muted: boolean;
  onToggleMute: () => void;
  onChoose: (choice: StoryChoice) => void;
  onSelectCareer: (career: CareerDef) => void;
  onReturnTitle: () => void;
}

const BG_MAP: Record<SceneBg, string> = {
  bedroom: './art/bedroom.jpg',
  classroom: './art/classroom.jpg',
  campus_night: './art/campus_night.jpg',
  alley: './art/alley.jpg',
  temple: './art/temple.jpg',
  court: './art/court.jpg',
  prison: './art/prison.jpg',
  office: './art/office.jpg',
  banquet: './art/banquet.jpg',
  parliament: './art/parliament.jpg',
  hospital: './art/hospital.jpg',
  seaside: './art/seaside.jpg',
};

export const VisualNovelStage: React.FC<Props> = ({
  state,
  node,
  muted,
  onToggleMute,
  onChoose,
  onSelectCareer,
  onReturnTitle,
}) => {
  const fullText = typeof node.text === 'function' ? node.text(state) : node.text;
  const [displayedLen, setDisplayedLen] = useState(0);
  const [drawer, setDrawer] = useState<'none' | 'profile' | 'history'>('none');
  const track = resolveBgmTrack(node.mood, state.age, node.bg, node.stageLabel);

  useEffect(() => {
    setDisplayedLen(0);
  }, [node.id]);

  useEffect(() => {
    bgmEngine.playTrack(track);
  }, [track]);

  useEffect(() => {
    if (displayedLen >= fullText.length) return;
    const timer = window.setTimeout(() => {
      setDisplayedLen((prev) => Math.min(fullText.length, prev + 2));
    }, 22);
    return () => window.clearTimeout(timer);
  }, [displayedLen, fullText]);

  const isTyping = displayedLen < fullText.length;
  const heroInfo = getProtagonistPortraitInfo(
    state.gender,
    state.age,
    state.stats.shadow,
    state.flags,
    state.careerId,
    state.stats.hp,
  );

  const visibleChoices = node.choices.filter(
    (c) => !(c.hideWhenLocked && c.condition && !c.condition(state)),
  );

  return (
    <div
      className={`vn-stage mood-${node.mood ?? 'calm'} bg-${node.bg}`}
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
            className="hud-btn bgm-btn"
            onClick={onToggleMute}
            title={muted ? '開啟背景音樂' : '靜音背景音樂'}
          >
            {muted ? <VolumeX size={15} /> : <Music size={15} />}
            <span>{muted ? '已靜音' : BGM_LABELS[track]}</span>
          </button>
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

      {/* 角色立繪區：左側為動態演變的主角日系人像，右側為當前對話對象 */}
      <div className="vn-character-area">
        <div className="vn-hero-card" style={{ borderColor: heroInfo.borderColor }}>
          <img
            src={heroInfo.src}
            alt={state.playerName}
            style={heroInfo.filter ? { filter: heroInfo.filter } : undefined}
          />
          <div
            className="vn-hero-card-tag"
            style={{ backgroundColor: heroInfo.borderColor }}
          >
            <div>{state.playerName}・{heroInfo.badge}</div>
            {heroInfo.subBadge && (
              <small style={{ display: 'block', fontSize: '0.72rem', opacity: 0.9 }}>
                {heroInfo.subBadge}
              </small>
            )}
          </div>
        </div>

        {node.portrait !== 'protagonist' && node.portrait !== 'none' && (
          <CharacterPortrait portrait={node.portrait} speaker={node.speaker} state={state} />
        )}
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
          {node.legalNote && (
            <div className="vn-legal-note">
              <ShieldAlert size={16} />
              <span>
                <strong>【法治與生命教育提醒】</strong>
                {node.legalNote}
              </span>
            </div>
          )}
        </div>

        {node.id === 'n_choose_career' || node.id === 'n_midlife_job_change' ? (
          <CareerSelectorPanel state={state} onSelectCareer={onSelectCareer} />
        ) : (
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
        )}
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
                <h4>出身背景・學歷與職業</h4>
                <div className="info-chip">
                  <strong>
                    {state.gender === 'female' ? '女性' : '男性'}・
                    {FAMILY_STRUCTURE_META[state.familyStructure].label}・
                    {FAMILY_WEALTH_META[state.familyWealth].label}
                  </strong>
                  <span>
                    管教方式：{PARENTING_STYLE_META[state.parentingStyle].label}
                    {'・'}學歷：{EDU_LABEL[state.higherEd]}
                    {state.careerId
                      ? `・職業：${CAREERS.find((c) => c.id === state.careerId)?.name ?? ''}`
                      : ''}
                    {state.flags.entered_politics ? '・從政中' : ''}
                    {state.flags.married ? '・已婚' : ''}
                    {state.flags.divorced ? '・離婚' : ''}
                    {state.flags.has_child ? '・育有子女' : ''}
                  </span>
                </div>
              </section>

              <section className="drawer-section">
                <h4>
                  <Users size={15} /> 關鍵夥伴好感度 (
                  {(Object.keys(COMPANION_META) as CompanionId[]).filter(
                    (c) => state.companions[c] !== 0,
                  ).length}
                  /{Object.keys(COMPANION_META).length})
                </h4>
                {(Object.keys(COMPANION_META) as CompanionId[])
                  .sort((a, b) => Math.abs(state.companions[b]) - Math.abs(state.companions[a]))
                  .map((cid) => {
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
