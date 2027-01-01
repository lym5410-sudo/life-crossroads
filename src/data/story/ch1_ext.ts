import type { StoryNode } from '../../types/game';

export const CH1_EXT_NODES: StoryNode[] = [
  {
    id: 'n_birth_allowance',
    age: 7,
    stageLabel: '童年理財・7歲',
    bg: 'bedroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: (s) =>
      `過年領了紅包，長輩笑著把紅包交給你。${
        s.familyWealth === 'poor'
          ? '雖然家裡手頭緊，媽媽還是讓你留下一小筆零用錢自己支配。'
          : '這是你人生第一次真正握有自己能決定的現金。'
      }你要怎麼處理這筆錢？`,
    choices: [
      {
        id: 'c_ba_save',
        label: '放進小豬撲滿存起來，養成儲蓄習慣',
        hint: '現金 +1,500、聲望 +3',
        effects: { stats: { cash: 1500, rep: 3 }, setFlags: { saved_red_envelope: true } },
        next: 'n_elem_cram',
      },
      {
        id: 'c_ba_toys',
        label: '立刻衝去文具店買全套戰鬥陀螺與貼紙請同學玩',
        hint: '現金 -500、夥伴好感 +6',
        effects: { stats: { cash: -500 }, companions: { su_yuqing: 6, zhou_zixuan: 6 } },
        next: 'n_elem_cram',
      },
      {
        id: 'c_ba_books',
        label: '挑幾本漫畫版歷史與科學百科回家看',
        hint: '學識 +5、現金 -300',
        effects: { stats: { skill: 5, cash: -300 } },
        next: 'n_elem_cram',
      },
    ],
  },
  {
    id: 'n_elem_pet',
    age: 8,
    stageLabel: '巷口小狗・8歲',
    bg: 'alley',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: '下雨的放學路上，你在紙箱裡發現一隻發抖的流浪小黃狗。牠濕漉漉地看著你，但家裡的規矩似乎不允許隨便養寵物。',
    choices: [
      {
        id: 'c_pet_home',
        label: '抱回家求大人收養，承諾自己每天負責清大小便',
        hint: '聲望 +5、現金 -800、體力 -2',
        effects: { stats: { rep: 5, cash: -800, hp: -2 }, setFlags: { adopted_dog: true } },
        next: 'n_elem_pet_after',
      },
      {
        id: 'c_pet_vet',
        label: '和蘇語晴一起聯絡動保志工與獸醫院幫忙找新家',
        hint: '學識 +3、蘇語晴好感 +8',
        effects: { stats: { skill: 3, rep: 4 }, companions: { su_yuqing: 8 } },
        next: 'n_elem_pet_after',
      },
      {
        id: 'c_pet_leave',
        label: '把傘留給紙箱遮雨後，默默走回家',
        hint: '平靜離開',
        effects: {},
        next: 'n_elem_homework',
      },
    ],
  },
  {
    id: 'n_elem_pet_after',
    age: 8,
    stageLabel: '生命的重量・8歲',
    bg: 'bedroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    fastSkip: true,
    text: (s) =>
      s.flags.adopted_dog
        ? '小狗正式成了家裡的一份子！每天清晨遛狗讓你更有責任感，也更懂得照顧弱小。'
        : '幾天後動保志工傳來照片，小黃狗已經被一戶好心人家收養，你心裡暖暖的。',
    choices: [
      {
        id: 'c_pa_done',
        label: '帶著這份溫暖繼續小學生活',
        effects: { stats: { rep: 3, hp: 3 } },
        next: 'n_elem_homework',
      },
    ],
  },
  {
    id: 'n_elem_friend_fight',
    age: 9,
    stageLabel: '友誼裂痕・9歲',
    bg: 'classroom',
    speaker: '周子軒',
    portrait: 'zhou_zixuan',
    mood: 'tense',
    text: '分組比賽輸了之後，周子軒一時心急怪你接力掉棒，你也很委屈，兩人在走廊大吵一架後開始冷戰。',
    choices: [
      {
        id: 'c_ff_talk',
        label: '放學後主動遞上一瓶麥香紅茶，說清楚彼此的想法',
        hint: '周子軒好感 +10、習得「清晰口才」',
        effects: { stats: { rep: 4 }, companions: { zhou_zixuan: 10 }, addSkills: ['eloquence'] },
        next: 'n_elem_bully',
      },
      {
        id: 'c_ff_cold',
        label: '賭氣一整個月不跟他說話，轉去找別班同學玩',
        hint: '周子軒好感 -10、暗影 +4',
        effects: { stats: { shadow: 4 }, companions: { zhou_zixuan: -10 } },
        next: 'n_elem_bully',
      },
    ],
  },
  {
    id: 'n_elem_sick',
    age: 10,
    stageLabel: '高燒住院・10歲',
    bg: 'hospital',
    speaker: '護理師',
    portrait: 'protagonist',
    mood: 'tense',
    fastSkip: true,
    text: '一場重感冒引發肺炎讓你住院三天。打點滴的夜晚特別漫長，看著病房天花板，你暗自決定以後怎麼對待自己的身體與課業。',
    choices: [
      {
        id: 'c_sick_sport',
        label: '出院後乖乖多喝水、早睡早起並多運動',
        hint: '健康 +8',
        effects: { stats: { hp: 8 } },
        next: 'n_elem_lie',
      },
      {
        id: 'c_sick_read',
        label: '趁住院期間把帶來的課外書全部看完',
        hint: '學識 +6、健康 +3',
        effects: { stats: { skill: 6, hp: 3 } },
        next: 'n_elem_lie',
      },
    ],
  },
  {
    id: 'n_elem_lie',
    age: 10,
    stageLabel: '考卷簽名・10歲',
    bg: 'bedroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'tense',
    text: (s) =>
      `數學小考只考了 58 分，老師要求明天一定要家長簽名。${
        s.parentingStyle === 'strict'
          ? '想到家裡高壓的管教，你手心冒汗、幾乎不敢把考卷拿出來。'
          : '你盯著那張紅字考卷，猶豫著要不要自己偷偷模仿大人的筆跡簽名。'
      }`,
    choices: [
      {
        id: 'c_lie_honest',
        label: '硬著頭皮拿給家人簽名，承認這次沒考好並訂正錯題',
        hint: '聲望 +6、學識 +4',
        effects: { stats: { rep: 6, skill: 4 } },
        next: 'n_elem_lie_after',
      },
      {
        id: 'c_lie_forge',
        label: '模仿大人筆跡偷簽名交差，祈禱老師不會發現',
        hint: '暗影 +10、被發現風險極高',
        effects: { stats: { shadow: 10, rep: -6 }, setFlags: { forged_signature: true } },
        next: 'n_elem_lie_after',
      },
    ],
  },
  {
    id: 'n_elem_lie_after',
    age: 10,
    stageLabel: '簽名後續・10歲',
    bg: 'classroom',
    speaker: '陳老師',
    portrait: 'teacher_chen',
    mood: 'calm',
    fastSkip: true,
    text: (s) =>
      s.flags.forged_signature
        ? '陳老師一眼就看出字跡不對，把你留到下課罰抄課文並聯絡家長，回家又是一頓嚴厲訓斥。'
        : '家人雖然唸了幾句，但還是陪你把錯題看了一遍，陳老師也肯定你的誠實。',
    choices: [
      {
        id: 'c_la_next',
        label: '記住這次的經驗，繼續往前走',
        effects: {},
        next: 'n_elem_pocket_money',
      },
    ],
  },
  {
    id: 'n_elem_fieldtrip',
    age: 11,
    stageLabel: '校外教學・11歲',
    bg: 'seaside',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'hopeful',
    text: '五年級校外教學去科博館與海邊生態園區，自由分組時有一位平常很內向的同學沒人要跟他一組。',
    choices: [
      {
        id: 'c_ft_invite',
        label: '主動拉他進你們這一組，大家一起完成學習單',
        hint: '聲望 +8、夥伴好感 +6',
        effects: { stats: { rep: 8 }, companions: { su_yuqing: 6, zhou_zixuan: 6 } },
        next: 'n_elem_class_leader',
      },
      {
        id: 'c_ft_play',
        label: '只顧著跟熟人拍照買紀念品，沒理會落單的同學',
        hint: '現金 -400',
        effects: { stats: { cash: -400 } },
        next: 'n_elem_class_leader',
      },
    ],
  },
  {
    id: 'n_elem_class_leader',
    age: 11,
    stageLabel: '班長選舉・11歲',
    bg: 'classroom',
    speaker: '陳老師',
    portrait: 'teacher_chen',
    mood: 'calm',
    text: '學期初要投票選班長與風紀股長，同學起鬨推你上台發表政見，你會怎麼做？',
    choices: [
      {
        id: 'c_cl_run',
        label: '大方上台講出自己的想法，認真替班上服務',
        hint: '聲望 +8、習得「清晰口才」',
        effects: { stats: { rep: 8 }, addSkills: ['eloquence'] },
        next: 'n_elem_secret_base',
      },
      {
        id: 'c_cl_pass',
        label: '婉拒提名，把時間留給自己的興趣與讀書',
        hint: '學識 +4',
        effects: { stats: { skill: 4 } },
        next: 'n_elem_secret_base',
      },
    ],
  },
  {
    id: 'n_elem_secret_base',
    age: 11,
    stageLabel: '巷尾廢墟・11歲',
    bg: 'alley',
    speaker: '高年級學長',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '巷尾舊倉庫成了附近小孩的秘密基地。這天幾個國中學長跑來，掏出一包香菸問你要不要「試一口才算夠義氣」。',
    choices: [
      {
        id: 'c_sb_no',
        label: '「才不要，臭死了！」直接拒絕並跑離現場',
        hint: '健康 +4、聲望 +6、習得「高度自律」',
        effects: { stats: { hp: 4, rep: 6 }, addSkills: ['self_control'] },
        next: 'n_elem_contest',
      },
      {
        id: 'c_sb_try',
        label: '被激將法激到，咳著試抽了一口',
        hint: '健康 -6、暗影 +10',
        effects: { stats: { hp: -6, shadow: 10 }, setFlags: { smoking_habit: true } },
        next: 'n_elem_contest',
      },
    ],
  },
  {
    id: 'n_elem_cram_pressure',
    age: 12,
    stageLabel: '升學壓力・12歲',
    bg: 'campus_night',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'tense',
    text: '小六下學期，身邊不少同學開始衝刺私立中學入學考，晚上九點半才從補習班下課。你要跟上這波衝刺嗎？',
    choices: [
      {
        id: 'c_cp_grind',
        label: '跟著刷題衝刺，提前把國一先修內容啃下來',
        hint: '學識 +8、體力 -5',
        effects: { stats: { skill: 8, hp: -5 } },
        next: 'n_elem_farewell',
      },
      {
        id: 'c_cp_balance',
        label: '保持自己的節奏，每天睡滿八小時最重要',
        hint: '健康 +6、學識 +3',
        effects: { stats: { hp: 6, skill: 3 } },
        next: 'n_elem_farewell',
      },
    ],
  },
  {
    id: 'n_elem_farewell',
    age: 12,
    stageLabel: '謝師宴・12歲',
    bg: 'banquet',
    speaker: '陳老師',
    portrait: 'teacher_chen',
    mood: 'warm',
    fastSkip: true,
    text: '畢業前的班級同樂會上，大家把寫給五年後自己的紙條塞進鐵盒裡。你寫下了什麼心願？',
    choices: [
      {
        id: 'c_fw_dream',
        label: '「希望五年後的我，依然對世界保持好奇與善良。」',
        effects: { stats: { rep: 3 } },
        next: 'n_elem_grad',
      },
      {
        id: 'c_fw_rich',
        label: '「希望五年後的我自由自在，沒有人能管我！」',
        effects: { stats: { shadow: 3 } },
        next: 'n_elem_grad',
      },
    ],
  },
  {
    id: 'n_elem_summer_camp',
    age: 12,
    stageLabel: '夏日營隊・12歲',
    bg: 'seaside',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'hopeful',
    text: '七月的海邊生態夏令營，晚上營火晚會大家圍成一圈唱歌。你想怎麼度過這幾天？',
    choices: [
      {
        id: 'c_sc_lead',
        label: '主動擔任小隊長照顧年紀更小的學弟妹',
        hint: '聲望 +6、夥伴好感 +6',
        effects: { stats: { rep: 6 }, companions: { su_yuqing: 6, zhou_zixuan: 6 } },
        next: 'n_comp_mei_delivery',
      },
      {
        id: 'c_sc_explore',
        label: '跟夥伴比賽抓潮間帶螃蟹與觀察星空',
        hint: '健康 +5、學識 +3',
        effects: { stats: { hp: 5, skill: 3 } },
        next: 'n_comp_mei_delivery',
      },
    ],
  },
  {
    id: 'n_elem_phone',
    age: 12,
    stageLabel: '第一支手機・12歲',
    bg: 'bedroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'calm',
    text: '升國中前，你終於擁有了第一支智慧型手機！群組訊息跳個不停，熱門手遊的限時抽卡活動也正誘惑著你。',
    choices: [
      {
        id: 'c_ph_rule',
        label: '設定螢幕使用時間上限，只用來查資料與聯絡同學',
        hint: '學識 +4、習得「高度自律」',
        effects: { stats: { skill: 4 }, addSkills: ['self_control'] },
        next: 'n_jr_orientation',
      },
      {
        id: 'c_ph_gacha',
        label: '偷偷拿零用錢去超商買點數卡抽限定角色',
        hint: '現金 -1,000、暗影 +5',
        effects: { stats: { cash: -1000, shadow: 5 } },
        next: 'n_jr_orientation',
      },
    ],
  },
];
