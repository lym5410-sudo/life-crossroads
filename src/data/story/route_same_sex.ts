import type { StoryNode } from '../../types/game';

// ───────────────── 獨立專線：同性伴侶／同婚之路（27歲 → 41歲） ─────────────────
export const ROUTE_SAME_SEX_NODES: StoryNode[] = [
  {
    id: 'n_ss_coming_out',
    age: 28,
    stageLabel: '向家人出櫃・28歲',
    bg: 'bedroom',
    speaker: '伴侶',
    portrait: 'su_yuqing',
    mood: 'tense',
    text: (s) =>
      `你和${s.flags.partner_name || '伴侶'}穩定交往兩年了。過年圍爐前夕，長輩又開始催著要介紹異性對象。你緊握著對方的手，決定要不要在今晚向家人坦承這段同性戀情。`,
    choices: [
      {
        id: 'c_ssco_tell',
        label: '深呼吸坦白出櫃：「這是我真心想共度一生的人，希望你們能認識他／她。」',
        hint: '聲望 +12、暗影 -8、伴侶好感 +18（可能引發家庭陣痛但無愧於心）',
        effects: {
          stats: { rep: 12, shadow: -8 },
          companions: { su_yuqing: 18, zhou_zixuan: 18 },
          setFlags: { came_out: true },
        },
        next: 'n_scam_invest',
      },
      {
        id: 'c_ssco_hide',
        label: '怕長輩心臟受不了，先以「室友／好朋友」名義低調隱瞞',
        hint: '暫時平靜，但伴侶心裡略感委屈',
        effects: {
          stats: { hp: -4 },
          companions: { su_yuqing: -6, zhou_zixuan: -6 },
          setFlags: { came_out: false },
        },
        next: 'n_scam_invest',
      },
    ],
  },
  {
    id: 'n_ss_register',
    age: 31,
    stageLabel: '同婚登記・31歲',
    bg: 'seaside',
    speaker: '戶政人員',
    portrait: 'zhou_zixuan',
    mood: 'warm',
    text: (s) =>
      `五月陽光燦爛，你和${s.flags.partner_name || '伴侶'}手牽手走進戶政事務所。證人欄上簽著摯友的名字，櫃檯人員微笑著遞上全新的配偶欄身分證。`,
    choices: [
      {
        id: 'c_ssr_marry',
        label: '簽下結婚書約！舉辦一場只邀請真心祝福親友的彩虹派對',
        hint: '現金 -120,000、聲望 +12、標記「已婚（同婚）」',
        effects: {
          stats: { cash: -120000, rep: 12 },
          companions: { su_yuqing: 15, zhou_zixuan: 15 },
          setFlags: { married: true, same_sex_married: true },
        },
        next: 'n_ss_home_plan',
      },
      {
        id: 'c_ssr_partner',
        label: '先不辦登記，但去公證意定監護與醫療代理權，保障彼此權益',
        hint: '現金 -20,000、習得「法律常識」、標記「已婚」',
        effects: {
          stats: { cash: -20000, rep: 8 },
          addSkills: ['law_sense'],
          setFlags: { married: true, same_sex_married: true },
        },
        next: 'n_ss_home_plan',
      },
      {
        id: 'c_ssr_break',
        label: '面對家族與社會壓力雙雙精疲力盡，含淚協議和平分手',
        hint: '轉入獨立單身專線',
        effects: {
          stats: { hp: -8 },
          setFlags: { married: false, in_relationship: false, same_sex_partner: false },
        },
        next: 'n_sg_freedom',
      },
    ],
  },
  {
    id: 'n_ss_home_plan',
    age: 33,
    stageLabel: '構築兩人的家・33歲',
    bg: 'office',
    speaker: '伴侶',
    portrait: 'su_yuqing',
    mood: 'calm',
    text: '婚後你們開始規劃共同居所。房價高漲之餘，偶爾還會遇到房東對同性伴侶的異樣眼光，你們決定怎麼安頓這個家？',
    choices: [
      {
        id: 'c_sshp_buy',
        label: '【共同買房】兩人合資付頭期款共同登記，再也不用看房東臉色',
        hint: '需現金 ≥ 350,000｜現金 -350,000、聲望 +12',
        condition: (s) => s.stats.cash >= 350000,
        lockedReason: '現金不足 350,000',
        effects: { stats: { cash: -350000, rep: 12 }, setFlags: { owns_house: true } },
        next: 'n_ss_family_choice',
      },
      {
        id: 'c_sshp_rent',
        label: '挑選友善社區合租明亮公寓，把存款留作未來夢想基金',
        hint: '現金 -60,000、體力 +4',
        effects: { stats: { cash: -60000, hp: 4 } },
        next: 'n_ss_family_choice',
      },
    ],
  },
  {
    id: 'n_ss_family_choice',
    age: 35,
    stageLabel: '家庭藍圖・35歲',
    bg: 'bedroom',
    speaker: '伴侶',
    portrait: 'zhou_zixuan',
    mood: 'warm',
    text: '三十五歲這年，看著身邊朋友紛紛有孩子，你們也認真討論起屬於兩個人的家庭藍圖：要透過合法收養程序迎接孩子，還是養貓狗享受兩人世界？',
    choices: [
      {
        id: 'c_ssfc_adopt',
        label: '申請合法共同收養，歷經漫長社工訪視後迎來可愛的孩子！',
        hint: '現金 -220,000、體力 -8、聲望 +14、標記「育有子女」',
        effects: { stats: { cash: -220000, hp: -8, rep: 14 }, setFlags: { has_child: true } },
        next: 'n_ss_social_test',
      },
      {
        id: 'c_ssfc_pets',
        label: '領養兩隻米克斯貓狗，把愛與存款留給彼此和環遊世界',
        hint: '現金 +100,000、健康 +8',
        effects: { stats: { cash: 100000, hp: 8 }, setFlags: { has_child: false } },
        next: 'n_ss_social_test',
      },
    ],
  },
  {
    id: 'n_ss_social_test',
    age: 38,
    stageLabel: '平權與眼光・38歲',
    bg: 'office',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'tense',
    text: '公司舉辦家庭日／家族聚餐時，有保守派主管或親戚當眾說出帶著偏見的酸言酸語。伴侶下意識收緊了牽著你的手。',
    choices: [
      {
        id: 'c_ssst_stand',
        label: '大方介紹「這是我合法結婚的配偶」，用不卑不亢的態度化解偏見',
        hint: '聲望 +14、伴侶好感 +15、習得「清晰口才」',
        effects: {
          stats: { rep: 14 },
          companions: { su_yuqing: 15, zhou_zixuan: 15 },
          addSkills: ['eloquence'],
        },
        next: 'n_ss_crisis',
      },
      {
        id: 'c_ssst_ignore',
        label: '不想在公開場合起衝突，笑笑帶過並提早帶伴侶離開',
        hint: '平穩度過、體力 +3',
        effects: { stats: { hp: 3 } },
        next: 'n_ss_crisis',
      },
    ],
  },
  {
    id: 'n_ss_crisis',
    age: 40,
    stageLabel: '相守十年・40歲',
    bg: 'seaside',
    speaker: '伴侶',
    portrait: 'su_yuqing',
    mood: 'warm',
    text: '一起走過十個年頭，熱戀期早已退去，生活剩下帳單、長輩照護與工作疲憊。你們坐在海邊長椅上，確認彼此是否依然願意牽手走完下半輩子。',
    choices: [
      {
        id: 'c_ssc_stay',
        label: '「這條路我們好不容易才走到這裡。」緊緊相擁，約定白頭偕老',
        hint: '聲望 +10、健康 +6、鎖定彩虹相守線',
        effects: {
          stats: { rep: 10, hp: 6 },
          companions: { su_yuqing: 15, zhou_zixuan: 15 },
          setFlags: { same_sex_bliss: true },
        },
        next: 'n_midlife_cross',
      },
      {
        id: 'c_ssc_divorce',
        label: '承認彼此成長方向不同，和平辦理離婚並祝福對方未來安好',
        hint: '現金 -100,000、轉入離婚後的人生',
        effects: {
          stats: { cash: -100000 },
          setFlags: { divorced: true, married: false, same_sex_bliss: false },
        },
        next: 'n_midlife_cross',
      },
    ],
  },
];
