import React, { useState } from 'react';
import { BookOpen, Check, Lock, Play, Sparkles, Zap } from 'lucide-react';
import {
  FAMILY_STRUCTURE_META,
  FAMILY_WEALTH_META,
  NG_PERKS,
  PARENTING_STYLE_META,
} from '../data/metadata';
import type {
  CharacterSetup,
  FamilyStructure,
  FamilyWealth,
  GameMode,
  Gender,
  MetaSave,
  NgPerkId,
  ParentingStyle,
} from '../types/game';

interface Props {
  meta: MetaSave;
  onStart: (setup: CharacterSetup) => void;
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
  const [gender, setGender] = useState<Gender>('male');
  const [familyStructure, setFamilyStructure] = useState<FamilyStructure>('two_parent');
  const [familyWealth, setFamilyWealth] = useState<FamilyWealth>('middle');
  const [parentingStyle, setParentingStyle] = useState<ParentingStyle>('democratic');
  const [mode, setMode] = useState<GameMode>('standard');
  const [selectedPerks, setSelectedPerks] = useState<NgPerkId[]>(meta.unlockedPerks);

  const togglePerk = (id: NgPerkId) => {
    setSelectedPerks((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };

  const handleGenderChange = (nextGender: Gender) => {
    setGender(nextGender);
    if (name === '林小路' && nextGender === 'female') setName('林小晴');
    if (name === '林小晴' && nextGender === 'male') setName('林小路');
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
            從出生家庭與管教方式開始，歷經校園、叛逆、戀愛婚姻與職場風暴。每個選擇都會改變你的人生與容貌。
          </p>

          <div className="title-portrait-preview">
            <img
              src={`./art/portraits/hero_${gender === 'female' ? 'f' : 'm'}_young.jpg`}
              alt="主角預覽"
            />
            <div className="title-preview-meta">
              <strong>{name || (gender === 'female' ? '林小晴' : '林小路')}</strong>
              <span>
                {gender === 'female' ? '女性主角' : '男性主角'}・
                {FAMILY_STRUCTURE_META[familyStructure].label}・
                {FAMILY_WEALTH_META[familyWealth].label}・
                {PARENTING_STYLE_META[parentingStyle].label}
              </span>
            </div>
          </div>

          <div className="title-meta-bar">
            <span>已遊玩 {meta.playCount} 輪</span>
            <span>・</span>
            <span>前世記憶點數：{meta.karmaPoints} pt</span>
          </div>
        </div>

        <div className="title-panel">
          <div className="form-row-2">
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
              <label>主角性別</label>
              <div className="seg-row">
                <button
                  type="button"
                  className={`seg-btn ${gender === 'male' ? 'active' : ''}`}
                  onClick={() => handleGenderChange('male')}
                >
                  男生
                </button>
                <button
                  type="button"
                  className={`seg-btn ${gender === 'female' ? 'active' : ''}`}
                  onClick={() => handleGenderChange('female')}
                >
                  女生
                </button>
              </div>
            </div>
          </div>

          <div className="form-group">
            <label>出身家庭結構</label>
            <div className="seg-row">
              {(Object.keys(FAMILY_STRUCTURE_META) as FamilyStructure[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`seg-btn ${familyStructure === k ? 'active' : ''}`}
                  onClick={() => setFamilyStructure(k)}
                >
                  {FAMILY_STRUCTURE_META[k].label}
                </button>
              ))}
            </div>
            <p className="origin-hint">{FAMILY_STRUCTURE_META[familyStructure].desc}</p>
          </div>

          <div className="form-group">
            <label>家庭經濟狀況</label>
            <div className="seg-row">
              {(Object.keys(FAMILY_WEALTH_META) as FamilyWealth[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`seg-btn ${familyWealth === k ? 'active' : ''}`}
                  onClick={() => setFamilyWealth(k)}
                >
                  {FAMILY_WEALTH_META[k].label}
                </button>
              ))}
            </div>
            <p className="origin-hint">{FAMILY_WEALTH_META[familyWealth].desc}</p>
          </div>

          <div className="form-group">
            <label>父母／長輩管教類型</label>
            <div className="seg-row">
              {(Object.keys(PARENTING_STYLE_META) as ParentingStyle[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`seg-btn ${parentingStyle === k ? 'active' : ''}`}
                  onClick={() => setParentingStyle(k)}
                >
                  {PARENTING_STYLE_META[k].label}
                </button>
              ))}
            </div>
            <p className="origin-hint">{PARENTING_STYLE_META[parentingStyle].desc}</p>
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
                <p>完整體驗童年、校園、8+9、戀愛婚姻與職場細節</p>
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
              <label>二周目繼承天賦</label>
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
              onClick={() =>
                onStart({
                  playerName: name,
                  gender,
                  familyStructure,
                  familyWealth,
                  parentingStyle,
                  mode,
                  activePerks: selectedPerks.filter((p) =>
                    meta.unlockedPerks.includes(p),
                  ),
                })
              }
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
