import type {
  ChoiceEffects,
  CompanionId,
  GameState,
  MetaSave,
  NgPerkId,
  StatKey,
  StoryChoice,
  StoryNode,
} from '../types/game';
import { CAREERS } from '../data/careers';
import { ACHIEVEMENTS, ENDINGS } from '../data/endings';

const META_STORAGE_KEY = 'life_crossroads_meta_v1';

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

export function loadMetaSave(): MetaSave {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<MetaSave>;
      return {
        playCount: parsed.playCount ?? 0,
        karmaPoints: parsed.karmaPoints ?? 0,
        unlockedEndings: parsed.unlockedEndings ?? [],
        unlockedAchievements: parsed.unlockedAchievements ?? [],
        unlockedPerks: parsed.unlockedPerks ?? [],
        unlockedCareers: parsed.unlockedCareers ?? [],
      };
    }
  } catch {
    // ignore storage errors
  }
  return {
    playCount: 0,
    karmaPoints: 0,
    unlockedEndings: [],
    unlockedAchievements: [],
    unlockedPerks: [],
    unlockedCareers: [],
  };
}

export function saveMetaSave(meta: MetaSave): void {
  try {
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // ignore storage errors
  }
}

export function unlockNgPerk(meta: MetaSave, perkId: NgPerkId, cost: number): MetaSave | null {
  if (meta.unlockedPerks.includes(perkId) || meta.karmaPoints < cost) return null;
  const updated: MetaSave = {
    ...meta,
    karmaPoints: meta.karmaPoints - cost,
    unlockedPerks: [...meta.unlockedPerks, perkId],
  };
  saveMetaSave(updated);
  return updated;
}

export function createNewGame(
  setup: import('../types/game').CharacterSetup,
  startNodeId: string,
): GameState {
  const {
    playerName,
    gender,
    familyStructure,
    familyWealth,
    parentingStyle,
    mode,
    activePerks,
  } = setup;

  const state: GameState = {
    playerName: playerName.trim() || (gender === 'female' ? '林小晴' : '林小路'),
    gender,
    familyStructure,
    familyWealth,
    parentingStyle,
    mode,
    currentNodeId: startNodeId,
    age: 6,
    educationTrack: 'none',
    higherEd: 'none',
    careerId: null,
    stats: {
      skill: 20,
      hp: 85,
      rep: 30,
      shadow: 5,
      cash: 500,
    },
    companions: {
      su_yuqing: 15,
      zhou_zixuan: 15,
      teacher_chen: 10,
      brother_hao: 0,
      senpai_wu: 0,
      lin_yuxuan: 0,
      chen_siying: 0,
      zhang_kaixiang: 0,
      xu_manling: 0,
      gao_zhiwei: 0,
      ye_xinru: 0,
      wang_dehua: 0,
      li_jiaying: 0,
      he_junhao: 0,
      grandma_mei: 10,
    },
    skills: [],
    items: [],
    flags: {},
    activePerks,
    history: [],
    endingId: null,
    newlyUnlockedAchievements: [],
  };

  // 家庭結構影響
  if (familyStructure === 'two_parent') {
    state.stats.rep = clamp(state.stats.rep + 5, 0, 100);
    state.stats.cash += 2000;
  } else if (familyStructure === 'single_parent') {
    state.stats.hp = clamp(state.stats.hp - 5, 0, 100);
    state.stats.rep = clamp(state.stats.rep + 3, 0, 100);
    state.skills.push('grit');
  } else if (familyStructure === 'grandparent') {
    state.stats.hp = clamp(state.stats.hp + 6, 0, 100);
    state.stats.shadow = clamp(state.stats.shadow + 4, 0, 100);
  }

  // 家庭經濟影響
  if (familyWealth === 'poor') {
    state.stats.cash = 200;
  } else if (familyWealth === 'middle') {
    state.stats.cash += 4500;
  } else if (familyWealth === 'rich') {
    state.stats.cash += 35000;
    state.stats.skill = clamp(state.stats.skill + 6, 0, 100);
  }

  // 父母管教類型影響
  if (parentingStyle === 'democratic') {
    state.stats.rep = clamp(state.stats.rep + 6, 0, 100);
    state.companions.su_yuqing += 5;
    state.companions.zhou_zixuan += 5;
  } else if (parentingStyle === 'strict') {
    state.stats.skill = clamp(state.stats.skill + 8, 0, 100);
    state.stats.shadow = clamp(state.stats.shadow + 8, 0, 100);
  } else if (parentingStyle === 'neglectful') {
    state.stats.shadow = clamp(state.stats.shadow + 10, 0, 100);
    state.stats.rep = clamp(state.stats.rep - 5, 0, 100);
  }

  if (activePerks.includes('perk_iron_will')) {
    if (!state.skills.includes('self_control')) state.skills.push('self_control');
    state.stats.shadow = clamp(state.stats.shadow - 5, 0, 100);
  }
  if (activePerks.includes('perk_warm_aura')) {
    state.stats.rep = clamp(state.stats.rep + 10, 0, 100);
    state.companions.su_yuqing += 15;
    state.companions.zhou_zixuan += 15;
    state.companions.teacher_chen += 15;
  }
  if (activePerks.includes('perk_family_fund')) {
    state.stats.cash += 15000;
    state.items.push('family_photo');
  }
  if (activePerks.includes('perk_quick_mind')) {
    state.stats.skill = clamp(state.stats.skill + 12, 0, 100);
    state.stats.hp = clamp(state.stats.hp + 8, 0, 100);
  }

  return state;
}

function applyEffects(state: GameState, effects?: ChoiceEffects): GameState {
  if (!effects) return state;

  const nextStats = { ...state.stats };
  if (effects.stats) {
    (Object.keys(effects.stats) as StatKey[]).forEach((key) => {
      const delta = effects.stats?.[key] ?? 0;
      if (key === 'cash') {
        nextStats.cash = nextStats.cash + delta;
      } else {
        nextStats[key] = clamp(nextStats[key] + delta, 0, 100);
      }
    });
  }

  const nextCompanions = { ...state.companions };
  if (effects.companions) {
    (Object.keys(effects.companions) as CompanionId[]).forEach((cid) => {
      const delta = effects.companions?.[cid] ?? 0;
      nextCompanions[cid] = clamp(nextCompanions[cid] + delta, -100, 100);
    });
  }

  let nextSkills = [...state.skills];
  if (effects.addSkills) {
    effects.addSkills.forEach((s) => {
      if (!nextSkills.includes(s)) nextSkills.push(s);
    });
  }
  if (effects.removeSkills) {
    nextSkills = nextSkills.filter((s) => !effects.removeSkills?.includes(s));
  }

  let nextItems = [...state.items];
  if (effects.addItems) {
    effects.addItems.forEach((it) => {
      if (!nextItems.includes(it)) nextItems.push(it);
    });
  }
  if (effects.removeItems) {
    nextItems = nextItems.filter((it) => !effects.removeItems?.includes(it));
  }

  const nextFlags = { ...state.flags, ...(effects.setFlags ?? {}) };
  if (effects.setFlags?.partner_id) {
    const pid = effects.setFlags.partner_id;
    nextFlags.same_sex_partner =
      (state.gender === 'female' && pid === 'su_yuqing') ||
      (state.gender === 'male' && pid === 'zhou_zixuan');
  }

  return {
    ...state,
    stats: nextStats,
    companions: nextCompanions,
    skills: nextSkills,
    items: nextItems,
    flags: nextFlags,
    educationTrack: effects.setEducationTrack ?? state.educationTrack,
    higherEd: effects.setHigherEd ?? state.higherEd,
  };
}

export function resolveEndingId(state: GameState): string {
  const { stats, items, flags, companions } = state;
  const domain =
    CAREERS.find((c) => c.id === state.careerId)?.domain ??
    (flags.gang_boss_path ? 'shadow' : 'trades');

  const pick = (arch: string) => `${arch}__${domain}`;

  // 1. 提早或最終觸發的法律／健康悲劇結局
  if (flags.impeached_prison) return pick('end_impeached_politician');
  if (flags.early_prison_end) return pick('end_prison_life');
  if (flags.early_drug_end || stats.hp <= 0) return pick('end_health_collapse');

  // 1.5 政壇光明與腐敗結局
  if (flags.entered_politics) {
    if (flags.corrupt_politician || stats.shadow >= 55) {
      return pick('end_corrupt_tycoon');
    }
    return pick('end_clean_statesman');
  }

  // 2. 浪子回頭（曾有前科或深陷暗影，但最終走回正途並重拾生活）
  if (
    (items.includes('criminal_record') || flags.was_delinquent) &&
    flags.redeemed &&
    stats.rep >= 45
  ) {
    return pick('end_redemption');
  }

  // 3. 地下／街頭路線結局
  if (flags.gang_boss_path && stats.shadow >= 60) {
    return companions.brother_hao >= 50 ? pick('end_street_legend') : pick('end_bitter_shadow');
  }
  if (items.includes('criminal_record') && !flags.redeemed) {
    return pick('end_marginalized');
  }

  // 3.5 同婚相守專屬結局
  if (flags.same_sex_bliss && !flags.divorced) {
    return pick('end_same_sex_bliss');
  }

  // 3.6 單身獨立專線專屬結局
  if (flags.single_life_path && !flags.married && stats.hp >= 40) {
    return pick('end_single_free');
  }

  // 4. 頂尖專業／創業成功路線
  if (stats.skill >= 75 && stats.cash >= 2500000 && stats.rep >= 60) {
    return (companions.su_yuqing >= 60 || companions.zhou_zixuan >= 60) && !flags.divorced
      ? pick('end_golden_partner')
      : pick('end_industry_leader');
  }

  // 5. 教育與公益引路人（高聲望 + 老師高好感）
  if (stats.rep >= 75 && companions.teacher_chen >= 45) {
    return pick('end_mentor_legacy');
  }

  // 5.5 單親守望 / 離婚重生
  if (flags.divorced && flags.has_child && flags.custody_won) {
    return pick('end_single_parent');
  }
  if (flags.divorced && stats.rep >= 40) {
    return pick('end_divorced_restart');
  }

  // 6. 穩定小康／溫暖陪伴
  if (stats.hp >= 50 && stats.rep >= 45 && stats.cash >= 300000) {
    return pick('end_warm_ordinary');
  }

  // 7. 漂泊孤獨／勉強度日
  return pick('end_lonely_drift');
}

export function selectCareer(
  state: GameState,
  career: import('../types/game').CareerDef,
  nextNodeId: string,
  nodesById: Record<string, StoryNode>,
): { nextState: GameState; metaUpdated: MetaSave } {
  const prevMeta = loadMetaSave();
  const mergedCareers = Array.from(new Set([...prevMeta.unlockedCareers, career.id]));
  const newMeta: MetaSave = {
    ...prevMeta,
    unlockedCareers: mergedCareers,
  };
  saveMetaSave(newMeta);

  const currentNode = nodesById[state.currentNodeId];
  const nextNode = nodesById[nextNodeId];

  const nextState: GameState = {
    ...state,
    careerId: career.id,
    currentNodeId: nextNodeId,
    age: nextNode ? nextNode.age : state.age,
    stats: {
      ...state.stats,
      cash: state.stats.cash + career.salary,
    },
    history: [
      ...state.history,
      {
        nodeId: currentNode?.id ?? 'n_choose_career',
        age: currentNode?.age ?? state.age,
        stageLabel: currentNode?.stageLabel ?? '職涯選擇',
        choiceLabel: `就職：${career.name}`,
        summary: `月薪參考 NT$${career.salary.toLocaleString()}`,
      },
    ],
  };

  return { nextState, metaUpdated: newMeta };
}

export function stepStory(
  state: GameState,
  choice: StoryChoice,
  nodesById: Record<string, StoryNode>,
): { nextState: GameState; metaUpdated?: MetaSave } {
  const currentNode = nodesById[state.currentNodeId];
  let updated = applyEffects(state, choice.effects);

  const summaryParts: string[] = [];
  if (choice.effects?.stats?.cash) {
    const c = choice.effects.stats.cash;
    summaryParts.push(`現金 ${c > 0 ? '+' : ''}${c.toLocaleString()}`);
  }
  if (choice.effects?.addItems?.length) {
    summaryParts.push(`獲得物品`);
  }
  if (choice.effects?.addSkills?.length) {
    summaryParts.push(`習得特質`);
  }

  updated.history = [
    ...updated.history,
    {
      nodeId: currentNode.id,
      age: currentNode.age,
      stageLabel: currentNode.stageLabel,
      choiceLabel: choice.label,
      summary: summaryParts.join('・') || choice.tag || '做出抉擇',
    },
  ];

  let nextId = typeof choice.next === 'function' ? choice.next(updated) : choice.next;

  // 在快刷模式下跳過標記為 fastSkip 的過渡節點（直接沿第一個無條件選項前進）
  let guard = 0;
  while (
    updated.mode === 'fast' &&
    nextId !== 'ENDING' &&
    nodesById[nextId]?.fastSkip &&
    guard < 5
  ) {
    guard += 1;
    const skipNode = nodesById[nextId];
    const autoChoice = skipNode.choices[0];
    if (!autoChoice) break;
    nextId = typeof autoChoice.next === 'function' ? autoChoice.next(updated) : autoChoice.next;
  }

  if (nextId === 'ENDING' || updated.stats.hp <= 0) {
    const endingId = resolveEndingId(updated);
    const ending = ENDINGS.find((e) => e.id === endingId) ?? ENDINGS[0];
    const newlyUnlocked = ACHIEVEMENTS.filter(
      (ach) => ach.check(updated, ending.id),
    ).map((a) => a.id);

    const prevMeta = loadMetaSave();
    const mergedEndings = Array.from(new Set([...prevMeta.unlockedEndings, ending.id]));
    const newlyUnlockedNewOnly = newlyUnlocked.filter(
      (id) => !prevMeta.unlockedAchievements.includes(id),
    );
    const mergedAchievements = Array.from(
      new Set([...prevMeta.unlockedAchievements, ...newlyUnlocked]),
    );

    const newMeta: MetaSave = {
      playCount: prevMeta.playCount + 1,
      karmaPoints: prevMeta.karmaPoints + ending.karmaReward + newlyUnlockedNewOnly.length * 10,
      unlockedEndings: mergedEndings,
      unlockedAchievements: mergedAchievements,
      unlockedPerks: prevMeta.unlockedPerks,
      unlockedCareers: prevMeta.unlockedCareers,
    };
    saveMetaSave(newMeta);

    return {
      nextState: {
        ...updated,
        endingId: ending.id,
        newlyUnlockedAchievements: newlyUnlocked,
      },
      metaUpdated: newMeta,
    };
  }

  const nextNode = nodesById[nextId];
  return {
    nextState: {
      ...updated,
      currentNodeId: nextId,
      age: nextNode ? nextNode.age : updated.age,
    },
  };
}
