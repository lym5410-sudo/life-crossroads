export type StatKey = 'skill' | 'hp' | 'rep' | 'shadow' | 'cash';

export type CompanionId =
  | 'su_yuqing'
  | 'zhou_zixuan'
  | 'teacher_chen'
  | 'brother_hao'
  | 'senpai_wu';

export type SkillId =
  | 'eloquence'
  | 'grit'
  | 'street_smart'
  | 'coding'
  | 'law_sense'
  | 'self_control'
  | 'martial_spirit';

export type ItemId =
  | 'honor_cert'
  | 'mod_scooter'
  | 'club_trophy'
  | 'criminal_record'
  | 'savings_book'
  | 'temple_amulet'
  | 'family_photo';

export type SceneBg =
  | 'bedroom'
  | 'classroom'
  | 'alley'
  | 'temple'
  | 'court'
  | 'office'
  | 'hospital'
  | 'seaside';

export type PortraitId = CompanionId | 'protagonist' | 'police' | 'none';

export type GameMode = 'standard' | 'fast';

export type NgPerkId =
  | 'perk_iron_will'
  | 'perk_warm_aura'
  | 'perk_family_fund'
  | 'perk_quick_mind';

export interface StatValues {
  skill: number;
  hp: number;
  rep: number;
  shadow: number;
  cash: number;
}

export interface ChoiceEffects {
  stats?: Partial<StatValues>;
  companions?: Partial<Record<CompanionId, number>>;
  addSkills?: SkillId[];
  removeSkills?: SkillId[];
  addItems?: ItemId[];
  removeItems?: ItemId[];
  setFlags?: Record<string, boolean | string | number>;
}

export interface StoryChoice {
  id: string;
  label: string;
  tag?: '正道' | '叛逆' | '風險' | '救贖' | '日常';
  hint?: string;
  condition?: (state: GameState) => boolean;
  lockedReason?: string;
  hideWhenLocked?: boolean;
  effects?: ChoiceEffects;
  next: string | ((state: GameState) => string);
}

export interface StoryNode {
  id: string;
  age: number;
  stageLabel: string;
  bg: SceneBg;
  speaker: string;
  portrait: PortraitId;
  mood?: 'calm' | 'tense' | 'warm' | 'dark' | 'hopeful';
  fastSkip?: boolean;
  text: string | ((state: GameState) => string);
  choices: StoryChoice[];
}

export interface LogEntry {
  nodeId: string;
  age: number;
  stageLabel: string;
  choiceLabel: string;
  summary: string;
}

export type Gender = 'male' | 'female';
export type FamilyStructure = 'two_parent' | 'single_parent' | 'grandparent';
export type FamilyWealth = 'poor' | 'middle' | 'rich';
export type ParentingStyle = 'democratic' | 'strict' | 'neglectful';

export interface CharacterSetup {
  playerName: string;
  gender: Gender;
  familyStructure: FamilyStructure;
  familyWealth: FamilyWealth;
  parentingStyle: ParentingStyle;
  mode: GameMode;
  activePerks: NgPerkId[];
}

export interface GameState {
  playerName: string;
  gender: Gender;
  familyStructure: FamilyStructure;
  familyWealth: FamilyWealth;
  parentingStyle: ParentingStyle;
  mode: GameMode;
  currentNodeId: string;
  age: number;
  stats: StatValues;
  companions: Record<CompanionId, number>;
  skills: SkillId[];
  items: ItemId[];
  flags: Record<string, boolean | string | number>;
  activePerks: NgPerkId[];
  history: LogEntry[];
  endingId: string | null;
  newlyUnlockedAchievements: string[];
}

export interface EndingDef {
  id: string;
  title: string;
  subtitle: string;
  category: '正道' | '平淡' | '暗影' | '救贖';
  karmaReward: number;
  description: string;
  epilogue: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (state: GameState, endingId: string) => boolean;
}

export interface NgPerkDef {
  id: NgPerkId;
  title: string;
  cost: number;
  description: string;
}

export interface MetaSave {
  playCount: number;
  karmaPoints: number;
  unlockedEndings: string[];
  unlockedAchievements: string[];
  unlockedPerks: NgPerkId[];
}
