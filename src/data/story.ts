import type { StoryNode } from '../types/game';

export const START_NODE_ID = 'n_birth';

export const STORY_NODES: StoryNode[] = [
  // ───────────────── 第一章：童年與小學 (6–12歲) ─────────────────
  {
    id: 'n_birth',
    age: 6,
    stageLabel: '童年啟蒙・6歲',
    bg: 'bedroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: (s) => {
      const famMap = {
        two_parent: '雙親同住',
        single_parent: '單親扶持',
        grandparent: '阿公阿嬤隔代照顧',
      };
      const wealthMap = {
        poor: '精打細算、節儉度日',
        middle: '平凡安穩',
        rich: '衣食無虞、資源充沛',
      };
      const parentMap = {
        democratic: '父母／長輩總是願意坐下來聽你說話',
        strict: '家裡對成績與規矩要求極為嚴格',
        neglectful: '大人忙於生計，幾乎放任你自己摸索成長',
      };
      return `清晨的陽光灑進房間。今年六歲的你（${s.playerName}）出生在一個${famMap[s.familyStructure]}、家境${wealthMap[s.familyWealth]}的家庭，且${parentMap[s.parentingStyle]}。即將背上書包踏入小學的你，第一個習慣將悄悄決定未來看待世界的方式。`;
    },
    choices: [
      {
        id: 'c_birth_book',
        label: '抱起桌上的百科全書與積木',
        tag: '正道',
        hint: '學識 +6，培養好奇心',
        effects: { stats: { skill: 6, rep: 3 } },
        next: 'n_elem_class',
      },
      {
        id: 'c_birth_street',
        label: '衝出門找巷口的鄰居小孩跑跳探險',
        tag: '日常',
        hint: '健康 +6、現金 +500（撿到/幫跑腿）',
        effects: { stats: { hp: 6, cash: 500, shadow: 3 } },
        next: 'n_elem_class',
      },
      {
        id: 'c_birth_quiet',
        label: '安靜坐在窗邊觀察大人們的一舉一動',
        tag: '正道',
        hint: '習得「清晰口才」基礎・聲望 +4',
        effects: { stats: { rep: 4, skill: 3 }, addSkills: ['eloquence'] },
        next: 'n_elem_class',
      },
    ],
  },
  {
    id: 'n_elem_class',
    age: 9,
    stageLabel: '國小三年級・9歲',
    bg: 'classroom',
    speaker: '陳老師',
    portrait: 'teacher_chen',
    mood: 'calm',
    fastSkip: true,
    text: '「作業沒交的自己站起來！」教室裡一陣安靜。你發現昨晚因為打電動忘了寫國語習作，旁邊的林晴正偷偷用眼神示意你要不要借她筆記參考寫完。',
    choices: [
      {
        id: 'c_elem_honest',
        label: '主動舉手承認，下課立刻補寫完畢',
        tag: '正道',
        hint: '聲望 +6、陳老師與林晴好感上升',
        effects: {
          stats: { rep: 6, skill: 4 },
          companions: { teacher_chen: 10, lin_qing: 8 },
          addItems: ['honor_cert'],
        },
        next: 'n_elem_friend',
      },
      {
        id: 'c_elem_rebel',
        label: '假裝沒聽到，被點到時還頂嘴「寫這個有什麼用」',
        tag: '叛逆',
        hint: '暗影 +10、聲望 -6，陳老師記下你的名字',
        effects: {
          stats: { shadow: 10, rep: -6 },
          companions: { teacher_chen: -12, lin_qing: -5 },
          setFlags: { elem_rebel: true },
        },
        next: 'n_elem_friend',
      },
    ],
  },
  {
    id: 'n_elem_friend',
    age: 11,
    stageLabel: '國小六年級・11歲',
    bg: 'alley',
    speaker: '林晴',
    portrait: 'lin_qing',
    mood: 'hopeful',
    text: '放學後的黃昏巷口，林晴抱著一疊參考書問你要不要一起準備國中資優/藝才甄試；同時，巷尾的投幣機台與高年級學長正朝你招手。',
    choices: [
      {
        id: 'c_elem_study',
        label: '和林晴一起去圖書館念書，穩紮穩打',
        tag: '正道',
        hint: '學識 +8、林晴好感 +12',
        effects: {
          stats: { skill: 8, rep: 4 },
          companions: { lin_qing: 12 },
        },
        next: 'n_junior_rebel',
      },
      {
        id: 'c_elem_arcade',
        label: '去巷尾混機台，跟學長學怎麼「借」零錢',
        tag: '叛逆',
        hint: '暗影 +12、現金 +1,200、習得「街頭生存」',
        effects: {
          stats: { shadow: 12, rep: -8, cash: 1200 },
          companions: { lin_qing: -8 },
          addSkills: ['street_smart'],
          setFlags: { was_delinquent: true },
        },
        next: 'n_junior_rebel',
      },
    ],
  },

  // ───────────────── 第二章：青春期・偏差與制裁 (13–18歲) ─────────────────
  {
    id: 'n_junior_rebel',
    age: 14,
    stageLabel: '國中二年級・14歲',
    bg: 'classroom',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'tense',
    text: '升上國中後課業壓力驟增。數學課上，黑板寫滿了聽不懂的公式，後排幾個同學正傳紙條約你等一下翻牆去網咖，而講台上的老師已經盯向這邊。',
    choices: [
      {
        id: 'c_jr_focus',
        label: '咬牙撐住睡意，下課留下來把題目弄懂',
        tag: '正道',
        hint: '學識 +10、體力 -4、習得「鋼鐵抗壓」',
        effects: {
          stats: { skill: 10, hp: -4, rep: 5 },
          companions: { teacher_chen: 10, lin_qing: 8 },
          addSkills: ['grit'],
        },
        next: 'n_high_fork',
      },
      {
        id: 'c_jr_skip',
        label: '上課公然趴睡，被叫醒時嗆老師翻牆翹課',
        tag: '叛逆',
        hint: '暗影 +15、聲望 -12，觸發「輔導室約談」',
        effects: {
          stats: { shadow: 15, rep: -12, skill: -4 },
          companions: { teacher_chen: -10, lin_qing: -10 },
          setFlags: { was_delinquent: true, skipped_school: true },
        },
        next: 'n_counseling',
      },
    ],
  },
  {
    id: 'n_counseling',
    age: 14,
    stageLabel: '輔導室・14歲',
    bg: 'classroom',
    speaker: '陳老師',
    portrait: 'teacher_chen',
    mood: 'tense',
    text: '記過單就壓在輔導室的玻璃墊下。陳老師泡了一杯熱茶推到你面前：「我知道你不笨，只是覺得沒人在乎你。這支大過我可以先壓下來，但你得告訴我你想怎麼走。」',
    choices: [
      {
        id: 'c_coun_accept',
        label: '低頭接過熱茶，答應老師每週留校補課與打球',
        tag: '救贖',
        hint: '聲望 +10、暗影 -8、陳老師好感 +18',
        effects: {
          stats: { rep: 10, shadow: -8, skill: 6, hp: 5 },
          companions: { teacher_chen: 18 },
        },
        next: 'n_high_fork',
      },
      {
        id: 'c_coun_slam',
        label: '「少假惺惺了！」一把推開茶杯摔門而出',
        tag: '叛逆',
        hint: '暗影 +14、被記大過，轉入宮廟街頭線',
        effects: {
          stats: { shadow: 14, rep: -12 },
          companions: { teacher_chen: -15 },
          setFlags: { school_demerit: true },
        },
        next: 'n_temple_intro',
      },
    ],
  },
  {
    id: 'n_temple_intro',
    age: 15,
    stageLabel: '廟口夜色・15歲',
    bg: 'temple',
    speaker: '阿豪哥',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '離開學校後，你在巷口宮廟認識了帶陣頭的阿豪哥。鼓聲震耳欲聾，他遞給你一根菸與一罐啤酒，拍拍你肩膀說：「學校不要你，廟裡兄弟罩你。今晚跟我去跑攤，現領兩千。」',
    choices: [
      {
        id: 'c_temple_smoke',
        label: '點起菸灌下啤酒，正式跟著阿豪哥混跡宮廟',
        tag: '叛逆',
        hint: '現金 +3,000、暗影 +16、健康 -10、獲得「宮廟平安符」',
        effects: {
          stats: { cash: 3000, shadow: 16, hp: -10, rep: -10 },
          companions: { brother_hao: 25, lin_qing: -15 },
          addSkills: ['martial_spirit'],
          addItems: ['temple_amulet'],
          setFlags: { temple_89: true, smoking_habit: true },
        },
        next: 'n_high_temptation',
      },
      {
        id: 'c_temple_refuse_smoke',
        label: '推掉菸酒只幫忙搬鼓賺工錢，心裡還留著一絲底線',
        tag: '救贖',
        hint: '現金 +1,500、聲望 +4、阿豪哥好感 +10',
        effects: {
          stats: { cash: 1500, rep: 4, shadow: 4 },
          companions: { brother_hao: 10 },
          addItems: ['temple_amulet'],
        },
        next: 'n_high_fork',
      },
    ],
  },
  {
    id: 'n_high_fork',
    age: 16,
    stageLabel: '升學抉擇・16歲',
    bg: 'classroom',
    speaker: '林晴',
    portrait: 'lin_qing',
    mood: 'calm',
    text: (s) =>
      `會考放榜了。看著手中的成績單${
        s.stats.skill >= 38 ? '（還算不錯）' : '（有些吃力）'
      }，林晴問你接下來打算怎麼選。這將決定你未來幾年的生活圈。`,
    choices: [
      {
        id: 'c_high_academic',
        label: '就讀普通高中，全力衝刺學測與社團專題',
        tag: '正道',
        hint: '需學識 ≥ 28｜學識 +12、聲望 +6',
        condition: (s) => s.stats.skill >= 28,
        lockedReason: '學識不足 28',
        effects: {
          stats: { skill: 12, rep: 6, cash: -2000 },
          companions: { lin_qing: 12 },
          addItems: ['club_trophy'],
        },
        next: 'n_college_club',
      },
      {
        id: 'c_high_vocational',
        label: '選擇高職汽修／資訊科，學一技之長兼半工半讀',
        tag: '日常',
        hint: '現金 +8,000、學識 +8、習得「技術專長」',
        effects: {
          stats: { cash: 8000, skill: 8, hp: -4, rep: 4 },
          addSkills: ['coding'],
        },
        next: 'n_college_club',
      },
      {
        id: 'c_high_dropout',
        label: '乾脆休學去車行打工，把錢拿去改裝一台帥氣白牌車',
        tag: '叛逆',
        hint: '暗影 +14、獲得「改裝白牌車」、進入街頭夜生活',
        effects: {
          stats: { shadow: 14, cash: -4000, rep: -8 },
          companions: { brother_hao: 15, lin_qing: -12 },
          addItems: ['mod_scooter'],
          setFlags: { was_delinquent: true },
        },
        next: 'n_high_temptation',
      },
    ],
  },
  {
    id: 'n_high_temptation',
    age: 17,
    stageLabel: '深夜巷弄・17歲',
    bg: 'alley',
    speaker: '損友阿凱',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '凌晨兩點的便利商店外，幾個混宮廟的哥們缺錢買改裝排氣管，慫恿你一起去「牽」沒拔鑰匙的機車，或是趁店員補貨時偷幾條高價香菸拿去轉賣。',
    choices: [
      {
        id: 'c_steal_yes',
        label: '壯著膽子下手偷竊，覺得「不被抓到就沒事」',
        tag: '風險',
        hint: '現金 +6,000、暗影 +20｜高機率觸發警方逮捕！',
        effects: {
          stats: { cash: 6000, shadow: 20, rep: -20 },
          setFlags: { committed_theft: true, was_delinquent: true },
        },
        next: 'n_juvenile_court',
      },
      {
        id: 'c_steal_resist_perk',
        label: '【高度自律】冷靜看穿後果，直接掉頭離開現場',
        tag: '救贖',
        hint: '需「高度自律」特質｜守住底線，聲望 +10',
        condition: (s) => s.skills.includes('self_control'),
        hideWhenLocked: true,
        effects: {
          stats: { rep: 10, shadow: -10 },
          companions: { lin_qing: 10 },
        },
        next: 'n_street_deep',
      },
      {
        id: 'c_steal_no',
        label: '「偷東西太丟臉了！」硬著頭皮拒絕，靠自己跑外送賺錢',
        tag: '救贖',
        hint: '現金 +4,000、體力 -6、聲望 +8、暗影 -5',
        effects: {
          stats: { cash: 4000, hp: -6, rep: 8, shadow: -5 },
          companions: { brother_hao: -5 },
        },
        next: 'n_street_deep',
      },
    ],
  },
  {
    id: 'n_juvenile_court',
    age: 17,
    stageLabel: '少年法庭・17歲',
    bg: 'court',
    speaker: '少年法庭法官',
    portrait: 'police',
    mood: 'tense',
    text: '監視器畫面拍得一清二楚，警察隔天就找上門。少年法庭內氣氛冰冷，法官看著你的筆錄與學校紀錄，詢問你是否願意認錯並接受保護管束與勞動服務。',
    choices: [
      {
        id: 'c_court_repent',
        label: '當庭向被害人與家人鞠躬道歉，接受輔導與保護管束',
        tag: '救贖',
        hint: '現金 -8,000（賠償）、獲得「前科紀錄」但保留救贖機會',
        effects: {
          stats: { cash: -8000, rep: 4, shadow: -6 },
          companions: { teacher_chen: 8 },
          addItems: ['criminal_record'],
          addSkills: ['law_sense'],
        },
        next: 'n_street_deep',
      },
      {
        id: 'c_court_defiant',
        label: '態度惡劣拒不賠償，出庭後立刻回去找阿豪哥討拍',
        tag: '叛逆',
        hint: '暗影 +18、聲望 -15、獲得「前科紀錄」',
        effects: {
          stats: { shadow: 18, rep: -15 },
          companions: { brother_hao: 15, teacher_chen: -20 },
          addItems: ['criminal_record'],
          setFlags: { gang_boss_path: true },
        },
        next: 'n_street_deep',
      },
    ],
  },

  // ───────────────── 第三章：青年・大學、職場與地下世界 (19–35歲) ─────────────────
  {
    id: 'n_college_club',
    age: 19,
    stageLabel: '青年時期・19歲',
    bg: 'classroom',
    speaker: '林晴',
    portrait: 'lin_qing',
    mood: 'hopeful',
    fastSkip: true,
    text: '十九歲的校園生活自由許多。你可以在專題實驗室與社團累積人脈，也可以趁年輕多打幾份工存第一桶金。',
    choices: [
      {
        id: 'c_col_tech',
        label: '泡在實驗室做系統開發，拼全國專題競賽',
        tag: '正道',
        hint: '學識 +14、體力 -6、習得「技術專長」',
        effects: {
          stats: { skill: 14, hp: -6, rep: 8 },
          companions: { lin_qing: 10 },
          addSkills: ['coding'],
        },
        next: 'n_first_job',
      },
      {
        id: 'c_col_parttime',
        label: '接家教與實習存錢，同時考取法律與財經證照',
        tag: '日常',
        hint: '現金 +35,000、習得「法律常識」、獲得「第一桶金存摺」',
        effects: {
          stats: { cash: 35000, skill: 8, rep: 6 },
          addSkills: ['law_sense'],
          addItems: ['savings_book'],
        },
        next: 'n_first_job',
      },
    ],
  },
  {
    id: 'n_street_deep',
    age: 20,
    stageLabel: '地下邊緣・20歲',
    bg: 'temple',
    speaker: '阿豪哥',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '二十歲這年，廟口的堂口開始接起地下錢莊討債與「特殊藥丸」轉運的生意。阿豪哥把一包白色粉末推到桌上：「這批貨送一趟五萬，壓力大自己也能來一口放鬆。」',
    choices: [
      {
        id: 'c_drugs_take',
        label: '經不起暴利與麻醉誘惑，吸食並幫忙運毒',
        tag: '風險',
        hint: '現金 +50,000、暗影 +30、健康 -35｜極高機率面臨重罪坐牢或暴斃！',
        effects: {
          stats: { cash: 50000, shadow: 30, hp: -35, rep: -35 },
          addItems: ['criminal_record'],
          setFlags: { touched_drugs: true, gang_boss_path: true },
        },
        next: (s) => (s.stats.shadow >= 75 ? 'n_prison_verdict' : 'n_ex_con_job'),
      },
      {
        id: 'c_drugs_refuse',
        label: '「碰毒會毀了一輩子！」拍桌拒絕，連夜離開堂口',
        tag: '救贖',
        hint: '守住最後底線！聲望 +15、暗影 -15、習得「高度自律」',
        effects: {
          stats: { rep: 15, shadow: -15 },
          companions: { brother_hao: -25, teacher_chen: 12 },
          addSkills: ['self_control'],
          setFlags: { refused_drugs: true },
        },
        next: 'n_ex_con_job',
      },
      {
        id: 'c_drugs_boss_only',
        label: '拒絕碰毒但接手討債業務，靠「街頭生存」坐穩二當家',
        tag: '叛逆',
        hint: '需「街頭生存」或「陣頭膽識」｜現金 +40,000、暗影 +18',
        condition: (s) =>
          s.skills.includes('street_smart') || s.skills.includes('martial_spirit'),
        lockedReason: '需要街頭生存或陣頭膽識',
        effects: {
          stats: { cash: 40000, shadow: 18, rep: -12 },
          companions: { brother_hao: 20 },
          setFlags: { gang_boss_path: true, refused_drugs: true },
        },
        next: 'n_midlife_cross',
      },
    ],
  },
  {
    id: 'n_prison_verdict',
    age: 22,
    stageLabel: '刑事法庭・22歲',
    bg: 'court',
    speaker: '審判長',
    portrait: 'police',
    mood: 'dark',
    text: '警方的釣魚行動在交易現場收網。面對運輸與持有二級毒品的事證，加上過去的素行紀錄，審判長宣讀了長達數年的有期徒刑判決。',
    choices: [
      {
        id: 'c_prison_accept',
        label: '在鐵窗裡徹底反省，出獄後從零開始面對社會',
        tag: '救贖',
        hint: '失去自由數年、現金歸零、健康 -15，出獄成為更生人',
        effects: {
          stats: { cash: -50000, hp: -15, shadow: -10, rep: 5 },
          setFlags: { served_prison: true },
        },
        next: 'n_ex_con_job',
      },
      {
        id: 'c_prison_sink',
        label: '在獄中與其他重刑犯結黨，徹底放棄正常人生',
        tag: '叛逆',
        hint: '直接觸發「鐵窗歲月・法律制裁」結局',
        effects: {
          stats: { shadow: 25, rep: -30 },
          setFlags: { early_prison_end: true },
        },
        next: 'ENDING',
      },
    ],
  },
  {
    id: 'n_ex_con_job',
    age: 24,
    stageLabel: '求職碰壁・24歲',
    bg: 'office',
    speaker: '人資主管',
    portrait: 'senpai_wu',
    mood: 'tense',
    text: (s) =>
      s.items.includes('criminal_record')
        ? '面試官看著你的良民證與空白履歷皺起眉頭：「抱歉，公司規定不能錄用有前科紀錄的人。」走出大樓，手機突然響起——是陳老師和林晴傳來的關心訊息。'
        : '離開街頭後，沒有顯赫學歷的你在求職市場四處碰壁。就在此時，過去的師長與夥伴伸出了手。',
    choices: [
      {
        id: 'c_excon_restart',
        label: '放下自尊去工地與職訓局從頭學起，徹底切斷損友',
        tag: '救贖',
        hint: '現金 +18,000、學識 +10、聲望 +15、標記「浪子回頭」',
        effects: {
          stats: { cash: 18000, skill: 10, rep: 15, shadow: -15, hp: -5 },
          companions: { teacher_chen: 15, lin_qing: 12 },
          setFlags: { redeemed: true },
        },
        next: 'n_romance',
      },
      {
        id: 'c_excon_back',
        label: '受夠了白眼，回頭找阿豪哥做灰色偏門生意',
        tag: '叛逆',
        hint: '現金 +60,000、暗影 +20、聲望 -15',
        effects: {
          stats: { cash: 60000, shadow: 20, rep: -15 },
          companions: { brother_hao: 15, lin_qing: -20 },
          setFlags: { gang_boss_path: true, redeemed: false },
        },
        next: 'n_midlife_cross',
      },
    ],
  },
  {
    id: 'n_first_job',
    age: 24,
    stageLabel: '初入職場・24歲',
    bg: 'office',
    speaker: '吳前輩',
    portrait: 'senpai_wu',
    mood: 'calm',
    text: '進入科技／顧問公司後，吳前輩把一份棘手的客戶專案交給你：「年輕人，這案子搞砸了會背鍋，但做成了明年就升你當組長。」',
    choices: [
      {
        id: 'c_job_grind',
        label: '全力以赴啃下專案，順便向吳前輩請教商業談判',
        tag: '正道',
        hint: '學識 +12、現金 +180,000、聲望 +10、體力 -8',
        effects: {
          stats: { skill: 12, cash: 180000, rep: 10, hp: -8 },
          companions: { senpai_wu: 20 },
          addSkills: ['eloquence'],
        },
        next: 'n_romance',
      },
      {
        id: 'c_job_balance',
        label: '準時下班維持運動與健康，穩穩領基本薪資就好',
        tag: '日常',
        hint: '體力 +10、現金 +90,000、聲望 +4',
        effects: {
          stats: { hp: 10, cash: 90000, rep: 4 },
          companions: { senpai_wu: 5 },
        },
        next: 'n_romance',
      },
    ],
  },
  {
    id: 'n_romance',
    age: 26,
    stageLabel: '戀愛與心動・26歲',
    bg: 'alley',
    speaker: '林晴',
    portrait: 'lin_qing',
    mood: 'hopeful',
    text: '二十六歲的夏夜，微風吹過街角咖啡廳。看著身邊走過無數次的那個人，或手機裡朋友介紹的相親對象，你開始思考感情在人生中的位置。',
    choices: [
      {
        id: 'c_rom_lin',
        label: '鼓起勇氣向林晴告白，正式牽起彼此的手',
        tag: '正道',
        hint: '需林晴好感 ≥ 15｜林晴好感 +25、進入穩定交往',
        condition: (s) => s.companions.lin_qing >= 15,
        lockedReason: '林晴好感度不足 15',
        effects: {
          stats: { rep: 6, cash: -12000 },
          companions: { lin_qing: 25 },
          setFlags: { in_relationship: true, partner_lin: true },
        },
        next: 'n_career_crisis',
      },
      {
        id: 'c_rom_date',
        label: '透過朋友介紹認識新對象，開始一段務實的戀愛',
        tag: '日常',
        hint: '現金 -10,000、體力 +4、進入戀愛關係',
        effects: {
          stats: { cash: -10000, hp: 4 },
          setFlags: { in_relationship: true },
        },
        next: 'n_career_crisis',
      },
      {
        id: 'c_rom_single',
        label: '「現在只想拚事業／顧好自己！」婉拒曖昧保持單身',
        tag: '日常',
        hint: '學識 +6、現金 +25,000、走單身路線',
        effects: {
          stats: { skill: 6, cash: 25000 },
          setFlags: { in_relationship: false },
        },
        next: 'n_career_crisis',
      },
    ],
  },
  {
    id: 'n_career_crisis',
    age: 30,
    stageLabel: '而立關卡・30歲',
    bg: 'office',
    speaker: '吳前輩',
    portrait: 'senpai_wu',
    mood: 'tense',
    text: '三十歲那年，公司爆發內部採購回扣醜聞，高層暗示只要你幫忙簽署一份假驗收單，就能分到一大筆封口費並升任經理；而你正站在人生最關鍵的十字路口。',
    choices: [
      {
        id: 'c_crisis_whistle',
        label: '拒絕同流合污！保留證據並與夥伴另起爐灶創業',
        tag: '正道',
        hint: '需學識 ≥ 45 或「法律常識」｜現金 +1,200,000、聲望 +18',
        condition: (s) => s.stats.skill >= 45 || s.skills.includes('law_sense'),
        lockedReason: '需要學識 ≥ 45 或具備法律常識',
        effects: {
          stats: { cash: 1200000, rep: 18, skill: 10 },
          companions: { lin_qing: 18, senpai_wu: 15 },
        },
        next: (s) => (s.flags.in_relationship ? 'n_marriage' : 'n_midlife_cross'),
      },
      {
        id: 'c_crisis_bribe',
        label: '收下回扣簽字，反正「大家都在做」',
        tag: '風險',
        hint: '現金 +800,000、暗影 +22、聲望 -25｜有遭檢調起訴風險',
        effects: {
          stats: { cash: 800000, shadow: 22, rep: -25 },
          companions: { lin_qing: -20, senpai_wu: -25 },
          addItems: ['criminal_record'],
          setFlags: { white_collar_crime: true },
        },
        next: (s) => (s.flags.in_relationship ? 'n_marriage' : 'n_midlife_cross'),
      },
      {
        id: 'c_crisis_resign',
        label: '默默遞出辭呈獨善其身，轉往安穩的中小企業',
        tag: '日常',
        hint: '現金 +250,000、體力 +6、聲望 +6',
        effects: {
          stats: { cash: 250000, hp: 6, rep: 6 },
        },
        next: (s) => (s.flags.in_relationship ? 'n_marriage' : 'n_midlife_cross'),
      },
    ],
  },
  {
    id: 'n_marriage',
    age: 31,
    stageLabel: '婚姻抉擇・31歲',
    bg: 'seaside',
    speaker: '伴侶',
    portrait: 'lin_qing',
    mood: 'warm',
    text: '交往幾年後，雙方家長開始催促婚事。看著桌上的婚戒目錄與租屋處的日常開銷，你們必須決定是否要簽下那張結婚證書。',
    choices: [
      {
        id: 'c_marry_yes',
        label: '舉辦溫馨婚禮，許下「執子之手」的承諾步入婚姻',
        tag: '正道',
        hint: '現金 -180,000（婚禮與成家）、聲望 +10、標記「已婚」',
        effects: {
          stats: { cash: -180000, rep: 10 },
          companions: { lin_qing: 15 },
          setFlags: { married: true },
        },
        next: 'n_parenthood',
      },
      {
        id: 'c_marry_no',
        label: '對婚姻感到恐懼而退縮，兩人和平分手退回朋友',
        tag: '日常',
        hint: '保留自由與現金，不進入婚姻線',
        effects: {
          stats: { hp: -4 },
          companions: { lin_qing: -15 },
          setFlags: { married: false, in_relationship: false },
        },
        next: 'n_midlife_cross',
      },
    ],
  },
  {
    id: 'n_parenthood',
    age: 34,
    stageLabel: '新生命到來・34歲',
    bg: 'bedroom',
    speaker: '伴侶',
    portrait: 'lin_qing',
    mood: 'warm',
    text: '婚後第三年，你們面對人生最現實的課題：是否要生小孩？房租、保母費與睡眠不足的夜晚近在眼前，但嬰兒床上的小生命又讓人無比動容。',
    choices: [
      {
        id: 'c_child_yes',
        label: '迎接寶寶誕生！扛起奶粉、托育與教育的甜蜜重擔',
        tag: '正道',
        hint: '現金 -220,000、體力 -10、聲望 +10、標記「育有子女」',
        effects: {
          stats: { cash: -220000, hp: -10, rep: 10 },
          setFlags: { has_child: true },
        },
        next: 'n_divorce_crisis',
      },
      {
        id: 'c_child_dink',
        label: '協議當「頂客族」，把時間與存款留給兩人世界',
        tag: '日常',
        hint: '現金 +120,000、體力 +6',
        effects: {
          stats: { cash: 120000, hp: 6 },
          setFlags: { has_child: false },
        },
        next: 'n_divorce_crisis',
      },
    ],
  },
  {
    id: 'n_divorce_crisis',
    age: 38,
    stageLabel: '婚姻風暴・38歲',
    bg: 'classroom',
    speaker: '伴侶',
    portrait: 'lin_qing',
    mood: 'tense',
    text: (s) =>
      s.flags.white_collar_crime || s.stats.shadow >= 45
        ? '你的灰色金流與長年冷戰終於引爆了家裡的爭吵。伴侶把離婚協議書放在桌上，眼眶泛紅地問你這段婚姻還要不要繼續。'
        : '柴米油鹽、長輩壓力與工作加班磨光了彼此的耐心。三十八歲的深夜，客廳陷入死寂，你們面對「修補關係」或「離婚分開」的重大抉擇。',
    choices: [
      {
        id: 'c_divorce_repair',
        label: '預約婚姻諮商並調整工作工時，誠實修復彼此的裂痕',
        tag: '救贖',
        hint: '現金 -40,000、聲望 +10、暗影 -8、維繫家庭完整',
        effects: {
          stats: { cash: -40000, rep: 10, shadow: -8, hp: 4 },
          companions: { lin_qing: 15 },
          setFlags: { divorced: false },
        },
        next: 'n_midlife_cross',
      },
      {
        id: 'c_divorce_custody',
        label: '簽字離婚並全力爭取孩子撫養權，成為獨立單親家長',
        tag: '風險',
        hint: '需「育有子女」｜現金 -150,000、體力 -12、開啟單親結局線',
        condition: (s) => Boolean(s.flags.has_child),
        hideWhenLocked: true,
        effects: {
          stats: { cash: -150000, hp: -12, rep: 6 },
          companions: { lin_qing: -30 },
          setFlags: { divorced: true, married: false, custody_won: true },
        },
        next: 'n_midlife_cross',
      },
      {
        id: 'c_divorce_split',
        label: '承認彼此不再適合，平靜簽字離婚各自重新出發',
        tag: '日常',
        hint: '現金 -100,000（財產分配）、開啟「離婚重生」路線',
        effects: {
          stats: { cash: -100000, rep: 2 },
          companions: { lin_qing: -25 },
          setFlags: { divorced: true, married: false, custody_won: false },
        },
        next: 'n_midlife_cross',
      },
    ],
  },

  // ───────────────── 第四章：中年・責任與救贖 (36–55歲) ─────────────────
  {
    id: 'n_midlife_cross',
    age: 42,
    stageLabel: '不惑之年・42歲',
    bg: 'alley',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'tense',
    text: (s) =>
      s.flags.gang_boss_path
        ? '四十出頭的你，在地方上已經有些名號，但警方掃黑風聲越來越緊，身體也因為長年熬夜菸酒開始發出警訊。'
        : '四十二歲的中年關口，父母漸漸老去、工作與生活壓力同時壓在肩上。這一次，你決定把重心放在哪裡？',
    choices: [
      {
        id: 'c_mid_mentor',
        label: '資助或投入社區／校園輔導工作，拉一把迷途的孩子',
        tag: '救贖',
        hint: '現金 -150,000、聲望 +20、暗影 -15（可觸發救贖或引路人線）',
        effects: {
          stats: { cash: -150000, rep: 20, shadow: -15, hp: 4 },
          companions: { teacher_chen: 20, lin_qing: 12 },
          setFlags: { redeemed: true },
        },
        next: 'n_senior_health',
      },
      {
        id: 'c_mid_expand',
        label: '趁勢擴張事業版圖，把所有資金與時間再拼一波',
        tag: '日常',
        hint: '現金 +1,500,000、學識 +10、體力 -18',
        effects: {
          stats: { cash: 1500000, skill: 10, hp: -18 },
        },
        next: 'n_senior_health',
      },
      {
        id: 'c_mid_gang_allin',
        label: '與阿豪哥聯手接下大型地下賭盤，徹底把靈魂賣給暗影',
        tag: '叛逆',
        hint: '現金 +2,000,000、暗影 +25、聲望 -25',
        condition: (s) => s.stats.shadow >= 40 || Boolean(s.flags.gang_boss_path),
        hideWhenLocked: true,
        effects: {
          stats: { cash: 2000000, shadow: 25, rep: -25, hp: -12 },
          companions: { brother_hao: 15 },
          setFlags: { gang_boss_path: true, redeemed: false },
        },
        next: 'n_senior_health',
      },
    ],
  },

  // ───────────────── 第五章：晚年・帳單與終章 (56–75歲) ─────────────────
  {
    id: 'n_senior_health',
    age: 62,
    stageLabel: '花甲之年・62歲',
    bg: 'hospital',
    speaker: '主治醫師',
    portrait: 'teacher_chen',
    mood: 'tense',
    fastSkip: true,
    text: (s) =>
      s.flags.smoking_habit || s.flags.touched_drugs || s.stats.hp < 40
        ? '醫院診間內，醫師看著你的健檢報告嘆了口氣：「年輕時菸酒與透支太兇了，現在血管與肝肺都已經亮紅燈，必須立刻徹底改變作息。」'
        : '六十二歲的健檢報告還算平穩，但體力明顯不如從前。你決定如何安排退休前的這幾年？',
    choices: [
      {
        id: 'c_sr_care',
        label: '乖乖戒除惡習、規律運動復健，珍惜剩下的時間',
        tag: '救贖',
        hint: '健康 +15、現金 -80,000',
        effects: {
          stats: { hp: 15, cash: -80000, rep: 5 },
        },
        next: 'n_final_sunset',
      },
      {
        id: 'c_sr_ignore',
        label: '「人都老了還管這麼多！」照樣熬夜應酬不忌口',
        tag: '風險',
        hint: '健康 -30｜若體力歸零將直接觸發健康崩壞結局！',
        effects: {
          stats: { hp: -30 },
          setFlags: { early_drug_end: true },
        },
        next: (s) => (s.stats.hp <= 25 ? 'ENDING' : 'n_final_sunset'),
      },
    ],
  },
  {
    id: 'n_final_sunset',
    age: 74,
    stageLabel: '人生黃昏・74歲',
    bg: 'seaside',
    speaker: '旁白',
    portrait: 'lin_qing',
    mood: 'warm',
    text: (s) =>
      `七十四歲的傍晚，海風輕輕吹過防波堤。你（${s.playerName}）坐在長椅上，看著夕陽緩緩沉入海平面。回首這一生走過的每一個十字路口，你心中浮現最後一個念頭——`,
    choices: [
      {
        id: 'c_final_peace',
        label: '闔上雙眼，坦然迎接屬於自己的人生總結',
        tag: '日常',
        hint: '查看結局與成就結算',
        effects: {},
        next: 'ENDING',
      },
    ],
  },
];

export const STORY_NODES_BY_ID: Record<string, StoryNode> = Object.fromEntries(
  STORY_NODES.map((n) => [n.id, n]),
);
