import type { CompanionId, ItemId, NgPerkDef, SkillId, StatKey } from '../types/game';

export const STAT_META: Record<
  StatKey,
  { label: string; short: string; color: string; max?: number }
> = {
  skill: { label: '學識專業', short: '學識', color: '#3b82f6', max: 100 },
  hp: { label: '健康體力', short: '健康', color: '#10b981', max: 100 },
  rep: { label: '聲望正氣', short: '聲望', color: '#f59e0b', max: 100 },
  shadow: { label: '叛逆暗影', short: '暗影', color: '#ef4444', max: 100 },
  cash: { label: '現金資產', short: '現金', color: '#8b5cf6' },
};

export const COMPANION_META: Record<
  CompanionId,
  { name: string; role: string; desc: string; accent: string }
> = {
  su_yuqing: {
    name: '蘇語晴',
    role: '文藝社團夥伴・自由設計師',
    desc: '溫柔卻很有主見的女生，總是在關鍵時刻用文字或設計陪你走過低潮。',
    accent: '#ec4899',
  },
  zhou_zixuan: {
    name: '周子軒',
    role: '熱血同學・建築工程師',
    desc: '陽光爽朗、重情重義的男生，無論在球場或工地都能扛起一片天。',
    accent: '#3b82f6',
  },
  teacher_chen: {
    name: '陳老師',
    role: '班導師・人生引路人',
    desc: '說話嚴厲但從不輕易放棄學生，關鍵時刻常替你擋下處分。',
    accent: '#0d9488',
  },
  brother_hao: {
    name: '阿豪',
    role: '不良堂口幹部',
    desc: '假借地方聚會名義吸收中輟少年的幫派分子，表面講義氣，實則將年輕人推向違法深淵。',
    accent: '#dc2626',
  },
  senpai_wu: {
    name: '吳前輩',
    role: '職場資深前輩',
    desc: '見過大風大浪的職場老鳥，只提拔肯扛責任、守信用的人。',
    accent: '#7c3aed',
  },
  lin_yuxuan: {
    name: '林宇軒',
    role: '實驗室戰友・科技研發夥伴',
    desc: '專注技術與開源精神的工程師，總在深夜陪你除錯、一起打造理想產品。',
    accent: '#0284c7',
  },
  chen_siying: {
    name: '陳思穎',
    role: '急診護理師・醫療守護者',
    desc: '在第一線搶救生命的護理師，總是溫柔又堅定地提醒你照顧身體與珍惜生命。',
    accent: '#10b981',
  },
  zhang_kaixiang: {
    name: '張凱翔',
    role: '法扶律師・法治防詐後盾',
    desc: '專攻弱勢扶助與防詐訴訟的律師，用法律知識替無助者撐起保護傘。',
    accent: '#6366f1',
  },
  xu_manling: {
    name: '許曼玲',
    role: '青少年社工師・輔導支柱',
    desc: '長駐少年輔導與更生關懷的社工師，相信每一個迷途的孩子都值得再一次機會。',
    accent: '#f59e0b',
  },
  gao_zhiwei: {
    name: '高志偉',
    role: '創業合夥人・商場戰友',
    desc: '充滿野心與行動力的創業搭檔，與你共患難，也在利益面前考驗彼此的初心。',
    accent: '#ea580c',
  },
  ye_xinru: {
    name: '葉心如',
    role: '深度調查記者・揭弊戰友',
    desc: '追查食安與政商弊案不手軟的記者，堅信陽光是最好的防腐劑。',
    accent: '#e11d48',
  },
  wang_dehua: {
    name: '王德華',
    role: '資深水電裝修師傅・技職恩師',
    desc: '滿手老繭的老師傅，手把手教你靠真本事吃飯，絕不偷工減料。',
    accent: '#d97706',
  },
  li_jiaying: {
    name: '李佳穎',
    role: '清廉檢察官・反貪防線',
    desc: '剛正不阿的檢察官，面對黑金與關說絕不妥協，是守護法治的最後防線。',
    accent: '#4f46e5',
  },
  he_junhao: {
    name: '何俊豪',
    role: '政壇改革盟友・選戰搭檔',
    desc: '主張公開透明與青年參政的改革派夥伴，在權力泥淖中與你互相監督。',
    accent: '#0891b2',
  },
  grandma_mei: {
    name: '阿梅姨',
    role: '社區關懷長輩・鄰里暖陽',
    desc: '巷口雜貨店與社區據點的靈魂人物，從你小時候的熱湯一路守護到銀髮共居。',
    accent: '#ec4899',
  },
};

export const SKILL_META: Record<SkillId, { name: string; desc: string }> = {
  eloquence: { name: '清晰口才', desc: '面試、談判與說服他人時更容易取得優勢。' },
  grit: { name: '鋼鐵抗壓', desc: '面對挫折、霸凌或低潮時較不容易崩潰。' },
  street_smart: { name: '街頭警覺', desc: '看穿地下陷阱與話術，避免被不法集團利用成替死鬼。' },
  coding: { name: '技術專長', desc: '掌握數位與工程實作能力，職場起薪大幅提升。' },
  law_sense: { name: '法律常識', desc: '懂得保護自己權益，也清楚觸法的真實代價。' },
  self_control: { name: '高度自律', desc: '面對成癮物與不當誘惑時，能守住最後底線。' },
  martial_spirit: { name: '衝動血氣', desc: '容易意氣用事捲入街頭衝突，反而成為幫派利用的對象。' },
};

export const ITEM_META: Record<ItemId, { name: string; desc: string; isNegative?: boolean }> = {
  honor_cert: { name: '模範生獎狀', desc: '小學時期的榮譽，提醒你曾經有過單純的努力。' },
  mod_scooter: { name: '違規改裝機車', desc: '噪音擾民且違法改裝，不僅易生車禍，更會遭警方開單扣車。', isNegative: true },
  club_trophy: { name: '全國競賽獎盃', desc: '高中社團與專題的心血結晶，升學與求職的強力加分。' },
  criminal_record: {
    name: '前科紀錄',
    desc: '良民證上的陰影，讓正職面試與信用貸款處處受阻。',
    isNegative: true,
  },
  savings_book: { name: '第一桶金存摺', desc: '靠自己存下的緊急預備金，面對風浪更有底氣。' },
  temple_amulet: { name: '堂口舊信物', desc: '當年誤入不良堂口留下的物品，提醒自己不可再被假義氣利用。', isNegative: true },
  family_photo: { name: '泛黃全家福', desc: '無論走得多遠，家人始終是你心底最柔軟的牽掛。' },
};

export const NG_PERKS: NgPerkDef[] = [
  {
    id: 'perk_iron_will',
    title: '前世警覺：鋼鐵意志',
    cost: 20,
    description: '開局自帶「高度自律」特質，叛逆暗影初始 -5，面對誘惑多一層防線。',
  },
  {
    id: 'perk_warm_aura',
    title: '前世善緣：溫暖氣場',
    cost: 25,
    description: '開局聲望 +10，夥伴初始好感度 +15。',
  },
  {
    id: 'perk_family_fund',
    title: '前世積蓄：小康起點',
    cost: 30,
    description: '開局現金 +NT$15,000，並攜帶「泛黃全家福」。',
  },
  {
    id: 'perk_quick_mind',
    title: '前世慧根：觸類旁通',
    cost: 35,
    description: '開局學識 +12、健康 +8，更容易解鎖高階專業路線。',
  },
];

export const FAMILY_STRUCTURE_META = {
  two_parent: {
    label: '雙親家庭',
    desc: '父母共同分擔家務與照顧，資源與陪伴較穩定（聲望 +5、現金 +2,000）。',
  },
  single_parent: {
    label: '單親家庭',
    desc: '早熟獨立、抗壓性強，開局習得「鋼鐵抗壓」（體力 -5、聲望 +3）。',
  },
  grandparent: {
    label: '隔代教養',
    desc: '由阿公阿嬤帶大，充滿人情味但管教較難跟上課業（健康 +6、暗影 +4）。',
  },
} as const;

export const FAMILY_WEALTH_META = {
  poor: {
    label: '貧窮清寒',
    desc: '從小精打細算，開局現金 NT$200，較早面對金錢與誘惑壓力。',
  },
  middle: {
    label: '普通小康',
    desc: '衣食無憂的平凡起點，開局現金 NT$5,000。',
  },
  rich: {
    label: '富有優渥',
    desc: '資源充足、補習與才藝不缺，開局現金 NT$35,000、學識 +6。',
  },
} as const;

export const PARENTING_STYLE_META = {
  democratic: {
    label: '民主開明',
    desc: '願意傾聽你的想法，情緒穩定（聲望 +6、夥伴初始好感 +5）。',
  },
  strict: {
    label: '威權嚴格',
    desc: '高壓要求成績與規矩（學識 +8，但叛逆暗影 +8）。',
  },
  neglectful: {
    label: '放任不管',
    desc: '自由度極高但缺乏引導（街頭適應力強、暗影 +10、聲望 -5）。',
  },
} as const;

