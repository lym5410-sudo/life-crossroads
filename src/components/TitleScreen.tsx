import React, { useState } from 'react';
import { BookOpen, Check, Lock, Play, Sparkles, Zap } from 'lucide-react';
import { NG_PERKS } from '../data/metadata';
import type { GameMode, MetaSave, NgPerkId } from '../types/game';

interface Props {
  meta: MetaSave;
  onStart: (name: string, mode: GameMode, activePerks: NgPerkId[]) => void;
  onUnlockPerk: (perkId: NgPerkId, cost: number) => void;
  onOpenGallery: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  meta,
  onStart,
  onUnlockPerk,
  onOpenGallery,
}) => {
  const [name, setName] = useState('林小路');
  const [mode, setMode] = useState<GameMode>('standard');
  const [selectedPerks, setSelectedPerks] = useState<NgPerkId[]>(meta.unlockedPerks);

  const togglePerk = (id: NgPerkId) => {
    setSelectedPerks((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  return (
    <div
      className="title-screen"
      style={{ backgroundImage: `url(./art/seaside.jpg)` }}
    >
      <div className="title-overlay" />
      <div className="title-container">
        <div className="title-hero">
          <div className="title-badge">台灣寫實戲劇化 × 日系視覺小說</div>
          <h1>人生十字路</h1>
          <p className="title-subtitle">
            從六歲啟程到七十四歲的黃昏。每一次偷懶、頂撞、義氣或自律，都會在未來某個轉角回頭找你。
          </p>
          <div className="title-meta-bar">
            <span>已遊玩 {meta.playCount} 輪</span>
            <span>・</span>
            <span>前世記憶點數：{meta.karmaPoints} pt</span>
          </div>
        </div>

        <div className="title-panel">
          <div className="form-group">
            <label htmlFor="player-name">主角姓名</label>
            <input
              id="player-name"
              type="text"
              maxLength={12}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="輸入你的名字..."
            />
          </div>

          <div className="form-group">
            <label>遊玩節奏模式</label>
            <div className="mode-grid">
              <button
                type="button"
                className={`mode-card ${mode === 'standard' ? 'active' : ''}`}
                onClick={() => setMode('standard')}
              >
                <div className="mode-title">
                  <Sparkles size={16} /> 標準人生
                </div>
                <p>完整體驗童年、校園、8+9與職場的每個細節</p>
              </button>
              <button
                type="button"
                className={`mode-card ${mode === 'fast' ? 'active' : ''}`}
                onClick={() => setMode('fast')}
              >
                <div className="mode-title">
                  <Zap size={16} /> 快刷多周目
                </div>
                <p>跳過日常過渡，直奔關鍵分歧與結局解鎖</p>
              </button>
            </div>
          </div>

          <div className="form-group">
            <div className="perk-header">
              <label>二周目繼承天賦（可用前世記憶點數解鎖）</label>
              <span className="karma-pill">{meta.karmaPoints} pt</span>
            </div>
            <div className="perk-grid">
              {NG_PERKS.map((perk) => {
                const isUnlocked = meta.unlockedPerks.includes(perk.id);
                const isActive = selectedPerks.includes(perk.id);
                const canAfford = meta.karmaPoints >= perk.cost;
                return (
                  <div
                    key={perk.id}
                    className={`perk-item ${isUnlocked ? 'unlocked' : 'locked'} ${
                      isActive ? 'selected' : ''
                    }`}
                    onClick={() => {
                      if (isUnlocked) togglePerk(perk.id);
                    }}
                  >
                    <div className="perk-item-top">
                      <strong>{perk.title}</strong>
                      {isUnlocked ? (
                        <span className="perk-status">
                          {isActive ? <Check size={14} /> : null}
                          {isActive ? '已啟用' : '點擊啟用'}
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="unlock-btn"
                          disabled={!canAfford}
                          onClick={(e) => {
                            e.stopPropagation();
                            onUnlockPerk(perk.id, perk.cost);
                            setSelectedPerks((prev) => [...prev, perk.id]);
                          }}
                        >
                          <Lock size={12} /> {perk.cost} pt
                        </button>
                      )}
                    </div>
                    <p>{perk.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="title-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onStart(name, mode, selectedPerks.filter((p) => meta.unlockedPerks.includes(p)))}
            >
              <Play size={18} /> 踏上人生十字路
            </button>
            <button type="button" className="btn-secondary" onClick={onOpenGallery}>
              <BookOpen size={18} /> 結局與成就圖鑑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
