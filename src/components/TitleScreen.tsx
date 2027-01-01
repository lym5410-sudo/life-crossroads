import React, { useState } from 'react';
import { BookOpen, Play } from 'lucide-react';
import {
  FAMILY_STRUCTURE_META,
  FAMILY_WEALTH_META,
  PARENTING_STYLE_META,
} from '../data/metadata';
import type {
  CharacterSetup,
  FamilyStructure,
  FamilyWealth,
  Gender,
  MetaSave,
  ParentingStyle,
} from '../types/game';

interface Props {
  meta: MetaSave;
  onStart: (setup: CharacterSetup) => void;
  onOpenGallery: () => void;
}

export const TitleScreen: React.FC<Props> = ({
  meta,
  onStart,
  onOpenGallery,
}) => {
  const [name, setName] = useState('林小路');
  const [gender, setGender] = useState<Gender>('male');
  const [familyStructure, setFamilyStructure] = useState<FamilyStructure>('two_parent');
  const [familyWealth, setFamilyWealth] = useState<FamilyWealth>('middle');
  const [parentingStyle, setParentingStyle] = useState<ParentingStyle>('democratic');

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
            從出生家庭與管教方式開始，歷經求學、升學、職涯、感情與人生風暴。每一個選擇，都將真實改寫你接下來的命運與結局。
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
            <span>已體驗 {meta.playCount} 段人生</span>
            <span>・</span>
            <span>已收集 {meta.unlockedEndings.length} 種結局</span>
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
                  mode: 'standard',
                  activePerks: [],
                })
              }
            >
              <Play size={20} /> 踏上人生十字路
            </button>
            <button type="button" className="btn-secondary" onClick={onOpenGallery}>
              <BookOpen size={20} /> 人生收集圖鑑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
