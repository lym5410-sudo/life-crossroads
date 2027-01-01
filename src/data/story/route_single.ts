import type { StoryNode } from '../../types/game';
import { getCareerName, weaveChildhoodEcho, weaveOriginSummary } from '../../engine/narrativeWeaver';

// ───────────────── 獨立專線：單身獨立之路（28歲 → 75歲自由終章） ─────────────────
export const ROUTE_SINGLE_NODES: StoryNode[] = [
  {
    id: 'n_sg_pressure',
    age: 28,
    stageLabel: '催婚攻防戰・28歲',
    bg: 'banquet',
    speaker: '親戚長輩',
    portrait: 'protagonist',
    mood: 'tense',
    text: '過年圍爐桌上，三姑六婆輪番上陣：「都快三十歲了怎麼還不找對象？再挑下去就沒人要了！」全桌目光都落在你身上。',
    choices: [
      {
        id: 'c_sgp_humor',
        label: '笑著端起茶杯：「我一個人過得比結婚還精彩，謝謝阿姨關心！」',
        hint: '聲望 +8、習得「清晰口才」',
        effects: { stats: { rep: 8 }, addSkills: ['eloquence'] },
        next: 'n_scam_invest',
      },
      {
        id: 'c_sgp_travel',
        label: '乾脆明年過年直接買機票出國獨旅，耳根清淨最重要',
        hint: '現金 -45,000、健康 +8',
        effects: { stats: { cash: -45000, hp: 8 } },
        next: 'n_scam_invest',
      },
    ],
  },
  {
    id: 'n_sg_freedom',
    age: 32,
    stageLabel: '單身黃金期・32歲',
    bg: 'office',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'hopeful',
    text: '沒有伴侶與育兒束縛的你，擁有完整的時間與金錢主導權。三十二歲的你決定把這份自由投資在什麼上面？',
    choices: [
      {
        id: 'c_sgf_studio',
        label: '【買下單身小宅】靠自己付頭期款買一間採光極佳的溫馨套房',
        hint: '需現金 ≥ 300,000｜現金 -300,000、聲望 +10',
        condition: (s) => s.stats.cash >= 300000,
        lockedReason: '現金不足 300,000',
        effects: { stats: { cash: -300000, rep: 10 }, setFlags: { owns_house: true, single_life_path: true } },
        next: 'n_sg_career_peak',
      },
      {
        id: 'c_sgf_study',
        label: '報名在職專班、考高階證照並獨自環遊各國開拓眼界',
        hint: '學識 +12、健康 +6、現金 -80,000',
        effects: { stats: { skill: 12, hp: 6, cash: -80000 }, setFlags: { single_life_path: true } },
        next: 'n_sg_career_peak',
      },
    ],
  },
  {
    id: 'n_sg_career_peak',
    age: 36,
    stageLabel: '獨行衝刺・36歲',
    bg: 'office',
    speaker: '吳前輩',
    portrait: 'senpai_wu',
    mood: 'hopeful',
    text: (s) =>
      `三十六歲的你在【${getCareerName(s)}】領域累積了深厚實力。由於不用顧忌家庭搬遷與育兒工時，一個極具挑戰性的跨界合作／創業機會找上了你！`,
    choices: [
      {
        id: 'c_sgcp_go',
        label: '全力接下挑戰，把個人品牌與資產推上顛峰',
        hint: '現金 +1,200,000、學識 +10、體力 -10',
        effects: { stats: { cash: 1200000, skill: 10, hp: -10, rep: 8 } },
        next: 'n_sg_lonely_night',
      },
      {
        id: 'c_sgcp_slow',
        label: '錢夠用就好，每週固定三天運動、閱讀與和老友聚餐',
        hint: '健康 +12、現金 +350,000',
        effects: { stats: { hp: 12, cash: 350000, rep: 6 } },
        next: 'n_sg_lonely_night',
      },
    ],
  },
  {
    id: 'n_sg_lonely_night',
    age: 40,
    stageLabel: '獨居急診夜・40歲',
    bg: 'hospital',
    speaker: '急診護理師',
    portrait: 'protagonist',
    mood: 'tense',
    text: '四十歲某個雨夜，你半夜突發急性盲腸炎，忍著劇痛自己叫計程車掛急診。在緊急聯絡人欄位前停筆的那一刻，你深刻體會到單身必須提前做好的準備。',
    choices: [
      {
        id: 'c_sgln_plan',
        label: '出院後立刻規劃完整醫療險、緊急支援圈與健康檢查機制',
        hint: '現金 -50,000、健康 +10、習得「高度自律」',
        effects: { stats: { cash: -50000, hp: 10, rep: 6 }, addSkills: ['self_control'] },
        next: 'n_sg_midlife_plan',
      },
      {
        id: 'c_sgln_tough',
        label: '擦乾冷汗笑笑：「一個人也照樣挺過來了！」繼續瀟灑過日子',
        hint: '習得「鋼鐵抗壓」、體力 -4',
        effects: { stats: { hp: -4 }, addSkills: ['grit'] },
        next: 'n_sg_midlife_plan',
      },
    ],
  },
  {
    id: 'n_sg_midlife_plan',
    age: 48,
    stageLabel: '單身中年信託・48歲',
    bg: 'office',
    speaker: '理財律師',
    portrait: 'senpai_wu',
    mood: 'calm',
    text: '四十八歲這年，你開始為自己設計「無後顧之憂的單身下半場」——包括安養信託、父母長照分擔，以及幾個老友提議的「退休共居計畫」。',
    choices: [
      {
        id: 'c_sgmp_trust',
        label: '設立銀行安養信託並預留長照基金，確保老後完全財務自主',
        hint: '現金 -150,000、聲望 +8、習得「法律常識」',
        effects: { stats: { cash: -150000, rep: 8 }, addSkills: ['law_sense'] },
        next: 'n_sg_elder_commune',
      },
      {
        id: 'c_sgmp_charity',
        label: '把部分積蓄投入流浪動物與偏鄉助學，讓人生更有溫度',
        hint: '現金 -200,000、聲望 +16',
        effects: { stats: { cash: -200000, rep: 16 } },
        next: 'n_sg_elder_commune',
      },
    ],
  },
  {
    id: 'n_sg_elder_commune',
    age: 63,
    stageLabel: '單身老後・63歲',
    bg: 'seaside',
    speaker: '摯友',
    portrait: 'zhou_zixuan',
    mood: 'warm',
    text: '六十三歲退休了！幾個同樣單身或喪偶的老友約你一起在宜蘭／淡水合買一棟有大院子的「銀髮共居宅」，彼此有獨立房間又能互相照應。',
    choices: [
      {
        id: 'c_sgec_join',
        label: '欣然加入銀髮共居宅！每天泡茶種花、輪流煮飯笑聲不斷',
        hint: '現金 -250,000、健康 +14、聲望 +10',
        effects: { stats: { cash: -250000, hp: 14, rep: 10 }, setFlags: { single_commune: true } },
        next: 'n_sg_final_sunset',
      },
      {
        id: 'c_sgec_solo',
        label: '入住頂級銀髮養生村或自在獨居，帶著相機獨自走遍世界',
        hint: '現金 -180,000、健康 +10',
        effects: { stats: { cash: -180000, hp: 10 } },
        next: 'n_sg_final_sunset',
      },
    ],
  },
  {
    id: 'n_sg_final_sunset',
    age: 75,
    stageLabel: '自由靈魂終章・75歲',
    bg: 'seaside',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: (s) =>
      `七十五歲的夕陽灑在防波堤上。你${weaveOriginSummary(s)}，${weaveChildhoodEcho(s)}；一生走過【${getCareerName(s)}】，並堅定選擇了不將就的單身自由之路。${
        s.flags.single_commune
          ? '身後不遠處，共居宅的老友們正喊著你回去吃晚飯。'
          : '你把自己照顧得很好，活成了自己最喜歡的模樣。'
      }`,
    choices: [
      {
        id: 'c_sgfs_end',
        label: '微笑迎向海風，為這段自由無悔的人生畫下句點',
        hint: '查看單身專屬結局',
        effects: {},
        next: 'ENDING',
      },
    ],
  },
];
