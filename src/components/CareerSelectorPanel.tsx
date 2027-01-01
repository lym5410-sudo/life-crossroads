import React, { useState } from 'react';
import { Briefcase, CheckCircle2, Lock } from 'lucide-react';
import {
  CAREER_DOMAINS,
  CAREERS,
  EDU_LABEL,
  checkCareerEligibility,
} from '../data/careers';
import type { CareerDef, CareerDomain, GameState } from '../types/game';

interface Props {
  state: GameState;
  onSelectCareer: (career: CareerDef) => void;
}

export const CareerSelectorPanel: React.FC<Props> = ({ state, onSelectCareer }) => {
  const domains = Object.keys(CAREER_DOMAINS) as CareerDomain[];
  const [activeDomain, setActiveDomain] = useState<CareerDomain>('tech');

  const domainCareers = CAREERS.filter((c) => c.domain === activeDomain);

  return (
    <div className="career-panel">
      <div className="career-panel-header">
        <div>
          <h3>
            <Briefcase size={18} /> 產業職涯選擇面板（54 種職業）
          </h3>
          <p className="muted-text">
            目前學歷：<strong>{EDU_LABEL[state.higherEd]}</strong>・學識{' '}
            <strong>{state.stats.skill}</strong>・聲望{' '}
            <strong>{state.stats.rep}</strong>・暗影{' '}
            <strong>{state.stats.shadow}</strong>
          </p>
        </div>
      </div>

      <div className="domain-tabs">
        {domains.map((d) => {
          const list = CAREERS.filter((c) => c.domain === d);
          const unlockedCount = list.filter((c) =>
            checkCareerEligibility(c, state).ok,
          ).length;
          return (
            <button
              key={d}
              type="button"
              className={`domain-tab ${activeDomain === d ? 'active' : ''}`}
              onClick={() => setActiveDomain(d)}
            >
              <span>
                {CAREER_DOMAINS[d].icon} {CAREER_DOMAINS[d].label}
              </span>
              <small>
                {unlockedCount}/{list.length}
              </small>
            </button>
          );
        })}
      </div>

      <div className="career-grid">
        {domainCareers.map((c) => {
          const elig = checkCareerEligibility(c, state);
          const isPreferred = c.preferredTracks?.includes(state.educationTrack);
          return (
            <button
              key={c.id}
              type="button"
              disabled={!elig.ok}
              className={`career-card ${elig.ok ? 'available' : 'locked'}`}
              onClick={() => onSelectCareer(c)}
            >
              <div className="career-card-top">
                <strong>{c.name}</strong>
                {elig.ok ? (
                  <span className="career-salary">
                    NT${c.salary.toLocaleString()}/期
                  </span>
                ) : (
                  <span className="career-lock">
                    <Lock size={13} /> {elig.reason}
                  </span>
                )}
              </div>
              <p>{c.desc}</p>
              {isPreferred && elig.ok && (
                <div className="career-match">
                  <CheckCircle2 size={13} /> 符合你的升學科別專長
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
