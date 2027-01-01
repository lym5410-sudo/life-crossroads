import type { AchievementDef, EndingDef } from '../types/game';

export const ENDINGS: EndingDef[] = [
  {
    id: 'end_golden_partner',
    title: '雙星並肩・黃金年代',
    subtitle: '與林晴攜手走過半世紀',
    category: '正道',
    karmaReward: 45,
    description: '你不僅在專業領域站上頂峰，更守住了從小到大的承諾。',
    epilogue:
      '退休那年，你和林晴在淡水河畔買了間看得到夕陽的小屋。桌上擺著泛黃的畢業照與獎盃，你們常笑著聊起國中教室裡那場差點改變彼此命運的考試。',
  },
  {
    id: 'end_industry_leader',
    title: '獨當一面・時代職人',
    subtitle: '憑藉硬實力寫下屬於自己的傳奇',
    category: '正道',
    karmaReward: 40,
    description: '你不靠背景，用數十年的自律與專業贏得業界敬重。',
    epilogue:
      '雖然一路上錯過了些許風花雪月，但每次看見自己帶領團隊完成的專案改變了人們的生活，你就知道當年熬夜苦讀的自己沒有白費。',
  },
  {
    id: 'end_mentor_legacy',
    title: '春風化雨・生命引路人',
    subtitle: '把當年被拉住的溫暖，傳給下一個迷途的孩子',
    category: '正道',
    karmaReward: 40,
    description: '你選擇回到校園或公益第一線，成為當年陳老師那樣的存在。',
    epilogue:
      '告別式那天，走廊站滿了你教過與輔導過的學生。有人帶著花，有人紅著眼眶說：「謝謝老師當年沒放棄我。」',
  },
  {
    id: 'end_redemption',
    title: '浪子回頭・破曉微光',
    subtitle: '曾經跌進深淵，卻親手把自己拉回陽光下',
    category: '救贖',
    karmaReward: 50,
    description: '你走過宮廟陣頭、承受過警局筆錄與社會異樣眼光，卻在最後一刻選擇止步與重生。',
    epilogue:
      '良民證上的污點花了好多年才被汗水沖淡。你在社區開了一間小小的工作坊，專門收留中輟少年。你比誰都清楚：走錯路並不可怕，可怕的是不敢回頭。',
  },
  {
    id: 'end_warm_ordinary',
    title: '微光日常・安穩餘生',
    subtitle: '沒有驚天動地，卻擁有最踏實的幸福',
    category: '平淡',
    karmaReward: 25,
    description: '你避開了致命的誘惑，也接受了平凡的自己，平安健康地走完一生。',
    epilogue:
      '傍晚的巷口飄來飯菜香，孫子在客廳追著貓跑。你泡了一壺茶，想起年輕時曾以為自己非得成為什麼大人物，如今才懂，平安本身就是最難得的奇蹟。',
  },
  {
    id: 'end_lonely_drift',
    title: '隨波逐流・孤影終章',
    subtitle: '一生都在妥協與將就中度過',
    category: '平淡',
    karmaReward: 20,
    description: '你沒有犯下不可饒恕的大錯，卻也始終沒為自己真正拼過一次。',
    epilogue:
      '老年的租屋處安靜得只聽見時鐘滴答聲。翻開手機通訊錄，竟找不到一個能隨時撥出去聊天的人。',
  },
  {
    id: 'end_street_legend',
    title: '廟口風雲・江湖大哥',
    subtitle: '在灰色地帶呼風喚雨，卻永遠無法走在陽光下',
    category: '暗影',
    karmaReward: 30,
    description: '你和阿豪哥把陣頭與街頭地盤越做越大，兄弟們都喊你一聲老大。',
    epilogue:
      '風光的背後是無數次半夜驚醒與警車鳴笛。當年的兄弟一個個進了監獄或疏遠，只剩你坐在香火鼎盛卻冷清的廟埕前，守著一輩子不敢卸下的防備。',
  },
  {
    id: 'end_bitter_shadow',
    title: '眾叛親離・暗巷孤狼',
    subtitle: '義氣變了質，最後連江湖也沒容下你',
    category: '暗影',
    karmaReward: 25,
    description: '你在地下世界越陷越深，為了利益與自保，最後連僅存的夥伴都失去了。',
    epilogue:
      '沒有家人、沒有正職，也沒有真正的兄弟。你在霓虹燈閃爍的暗巷裡度過餘生，總在想如果國中那天有去上課，現在會不會不一樣。',
  },
  {
    id: 'end_marginalized',
    title: '前科烙印・社會邊緣',
    subtitle: '一時的貪念與衝動，換來半輩子的無形枷鎖',
    category: '暗影',
    karmaReward: 25,
    description: '偷竊與暴力留下的前科紀錄，讓你一次次在履歷表「有無犯罪紀錄」那一欄前停筆。',
    epilogue:
      '你只能打著日領的粗工勉強餬口，看著昔日同學在各自的人生發光。法律的刑期只有幾個月，但社會的眼光卻彷彿沒有盡頭。',
  },
  {
    id: 'end_prison_life',
    title: '鐵窗歲月・法律制裁',
    subtitle: '跨過紅線的那一刻，自由就成了奢侈品',
    category: '暗影',
    karmaReward: 30,
    description: '參與幫派鬥毆、毒品交易或重大竊盜，讓你直接面對司法最嚴厲的制裁。',
    epilogue:
      '冰冷的鐵門關上時，外頭的夏天才剛開始。透過高牆上的小鐵窗望著天空，你終於明白陳老師當年說的那句話：「自由，是失去後才懂的代價。」',
  },
  {
    id: 'end_health_collapse',
    title: '燈枯油盡・成癮代價',
    subtitle: '身體發出的求救訊號，你一次也沒有聽進去',
    category: '暗影',
    karmaReward: 30,
    description: '長期抽菸酗酒、接觸毒品或無止盡的熬夜透支，讓生命提早亮起紅燈。',
    epilogue:
      '加護病房的監視器發出規律卻冰冷的嗶嗶聲。你想再吸一口自由的空氣，卻發現連抬起手的力氣都已經耗盡。',
  },
  {
    id: 'end_single_parent',
    title: '單親守望・為愛剛強',
    subtitle: '一個人撐起一個家，把所有溫柔都留給孩子',
    category: '救贖',
    karmaReward: 35,
    description: '經歷婚姻破裂與離婚官司後，你獨自扛起撫養孩子的責任，在現實中咬牙前行。',
    epilogue:
      '孩子的畢業典禮上，他把花束塞進你懷裡說：「這些年辛苦了。」你紅著眼眶笑出來，所有的委屈與疲憊都在這一刻有了答案。',
  },
  {
    id: 'end_divorced_restart',
    title: '離婚重生・各自安好',
    subtitle: '承認不適合也是一種勇氣，後半生為自己而活',
    category: '平淡',
    karmaReward: 30,
    description: '你在中年選擇結束一段消耗彼此的婚姻，重新整理生活、找回久違的平靜。',
    epilogue:
      '簽下離婚協議書那天外頭下著小雨，但幾年後你搬進採光良好的小公寓，學會一個人煮咖啡、旅行與對自己溫柔。',
  },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_first_life',
    title: '初入紅塵',
    description: '完成第一輪《人生十字路》完整旅程。',
    icon: '🌱',
    check: () => true,
  },
  {
    id: 'ach_happy_family',
    title: '執子之手',
    description: '步入婚姻並迎來新生命，且未走上離婚收場。',
    icon: '💍',
    check: (s) => Boolean(s.flags.married && s.flags.has_child && !s.flags.divorced),
  },
  {
    id: 'ach_divorce_storm',
    title: '破碎與重生',
    description: '經歷婚姻危機並做出離婚的抉擇。',
    icon: '💔',
    check: (s) => Boolean(s.flags.divorced),
  },
  {
    id: 'ach_model_student',
    title: '模範學霸',
    description: '學識專業達到 80 以上並走上正道結局。',
    icon: '🎓',
    check: (s, eid) =>
      s.stats.skill >= 80 &&
      ['end_golden_partner', 'end_industry_leader', 'end_mentor_legacy'].includes(eid),
  },
  {
    id: 'ach_temple_89',
    title: '廟口少年',
    description: '混跡宮廟並獲得「宮廟平安符」與「改裝白牌車」。',
    icon: '🏮',
    check: (s) =>
      s.items.includes('temple_amulet') && s.items.includes('mod_scooter'),
  },
  {
    id: 'ach_prodigal_return',
    title: '浪子回頭金不換',
    description: '達成「浪子回頭・破曉微光」救贖結局。',
    icon: '🌅',
    check: (_s, eid) => eid === 'end_redemption',
  },
  {
    id: 'ach_say_no_drugs',
    title: '拒絕毒害',
    description: '在暗影誘惑事件中堅決拒絕毒品並守住底線。',
    icon: '🛡️',
    check: (s) => Boolean(s.flags.refused_drugs),
  },
  {
    id: 'ach_law_sanction',
    title: '鐵窗警鐘',
    description: '觸發法律制裁並進入「鐵窗歲月」結局。',
    icon: '⚖️',
    check: (_s, eid) => eid === 'end_prison_life',
  },
  {
    id: 'ach_millionaire',
    title: '白手起家',
    description: '結局時擁有超過 NT$3,000,000 現金資產。',
    icon: '💎',
    check: (s) => s.stats.cash >= 3000000,
  },
  {
    id: 'ach_true_friendship',
    title: '一生摯友',
    description: '任意一位夥伴好感度達到 80 以上。',
    icon: '🤝',
    check: (s) => Object.values(s.companions).some((v) => v >= 80),
  },
];
