import type { AchievementDef, CareerDomain, EndingDef, GameState } from '../types/game';
import { getCareerName, weaveChildhoodEcho, weaveFamilyContext, weaveOriginSummary } from '../engine/narrativeWeaver';

interface ArchetypeBase {
  id: string;
  titlePrefix: string;
  subtitle: string;
  category: '正道' | '平淡' | '暗影' | '救贖';
  karmaReward: number;
  description: string;
  epilogue: string;
}

const ARCHETYPES: ArchetypeBase[] = [
  {
    id: 'end_golden_partner',
    titlePrefix: '雙星並肩',
    subtitle: '與摯愛伴侶攜手走過半世紀',
    category: '正道',
    karmaReward: 45,
    description: '你不僅在專業領域站上頂峰，更守住了從年少到白頭的深厚承諾。',
    epilogue: '退休那年，你們在河畔買了間看得到夕陽的小屋。桌上擺著合照與獎盃，你們笑著聊起這輩子走過的風雨。',
  },
  {
    id: 'end_industry_leader',
    titlePrefix: '時代職人',
    subtitle: '憑藉硬實力寫下屬於自己的傳奇',
    category: '正道',
    karmaReward: 40,
    description: '你不靠背景，用數十年的自律與專業贏得業界敬重。',
    epilogue: '每次看見自己帶領團隊完成的成果改變了人們的生活，你就知道當年熬夜苦讀與咬牙撐過的低潮沒有白費。',
  },
  {
    id: 'end_mentor_legacy',
    titlePrefix: '春風化雨',
    subtitle: '把當年被拉住的溫暖，傳給下一個迷途的孩子',
    category: '正道',
    karmaReward: 40,
    description: '你選擇回到校園或公益第一線，成為當年陳老師那樣的存在。',
    epilogue: '告別式那天，走廊站滿了你教過與輔導過的後輩。有人紅著眼眶說：「謝謝你當年沒放棄我。」',
  },
  {
    id: 'end_clean_statesman',
    titlePrefix: '清流典範',
    subtitle: '不收黑金、不搞關說，用政策真正改變社會',
    category: '正道',
    karmaReward: 50,
    description: '你踏入政壇後頂住派系與財團壓力推動透明改革，成為被選民記住一輩子的清流。',
    epilogue: '卸任那天沒有華麗排場，只有巷口賣麵的阿伯特地端出一碗加蛋陽春麵：「謝謝你當年把我們這條路修好。」',
  },
  {
    id: 'end_redemption',
    titlePrefix: '浪子回頭',
    subtitle: '曾經跌進深淵，卻親手把自己拉回陽光下',
    category: '救贖',
    karmaReward: 50,
    description: '你走過偏差、承受過警局筆錄與異樣眼光，卻在最後一刻選擇止步與重生。',
    epilogue: '過往的污點花了好多年才被汗水沖淡。你把自己的故事變成警惕，拉住下一個差點墜落的少年。',
  },
  {
    id: 'end_single_parent',
    titlePrefix: '單親守望',
    subtitle: '一個人撐起一個家，把所有溫柔都留給孩子',
    category: '救贖',
    karmaReward: 35,
    description: '經歷婚姻破裂與離婚官司後，你獨自扛起撫養孩子的責任，在現實中咬牙前行。',
    epilogue: '孩子的畢業典禮上，他把花束塞進你懷裡說：「這些年辛苦了。」所有的委屈都在這一刻有了答案。',
  },
  {
    id: 'end_warm_ordinary',
    titlePrefix: '微光日常',
    subtitle: '沒有驚天動地，卻擁有最踏實的幸福',
    category: '平淡',
    karmaReward: 25,
    description: '你避開了致命的誘惑，也接納了平凡的自己，平安健康地走完一生。',
    epilogue: '傍晚的巷口飄來飯菜香。你泡了一壺茶，才懂平安本身就是人生最難得的奇蹟。',
  },
  {
    id: 'end_divorced_restart',
    titlePrefix: '離婚重生',
    subtitle: '承認不適合也是一種勇氣，後半生為自己而活',
    category: '平淡',
    karmaReward: 30,
    description: '你在中年選擇結束消耗彼此的婚姻，重新整理生活、找回久違的平靜。',
    epilogue: '簽下離婚協議書那天外頭下著小雨，但幾年後你學會一個人煮咖啡、旅行與對自己溫柔。',
  },
  {
    id: 'end_lonely_drift',
    titlePrefix: '隨波逐流',
    subtitle: '一生都在妥協與將就中度過',
    category: '平淡',
    karmaReward: 20,
    description: '你沒有犯下不可饒恕的大錯，卻也始終沒為自己真正拼過一次。',
    epilogue: '老年的租屋處安靜得只聽見時鐘滴答聲，翻開手機竟找不到一個隨時能約出來喝茶的人。',
  },
  {
    id: 'end_street_legend',
    titlePrefix: '暗巷亡命',
    subtitle: '虛幻的江湖義氣，換來一輩子見不得光的恐懼',
    category: '暗影',
    karmaReward: 20,
    description: '你曾以為靠拳頭與不法勢力就能呼風喚雨，卻在不斷的衝突、查緝與背叛中失去所有真正的自由。',
    epilogue: '表面風光背後是無數次半夜驚醒與警車鳴笛。當年的同夥入獄的入獄、切割的切割，只剩孤獨與漫長的司法追訴。',
  },
  {
    id: 'end_bitter_shadow',
    titlePrefix: '眾叛親離',
    subtitle: '把偏差當義氣，最後連最親近的人都徹底心寒',
    category: '暗影',
    karmaReward: 20,
    description: '你在違法泥淖裡越陷越深，為了短期利益一次次傷害他人，最終失去所有信任。',
    epilogue: '沒有家人、沒有正職，也沒有真正的朋友。你總在想，如果當年肯聽師長一句勸，人生會不會完全不同。',
  },
  {
    id: 'end_marginalized',
    titlePrefix: '前科烙印',
    subtitle: '一時的貪念與衝動，換來半輩子的無形枷鎖',
    category: '暗影',
    karmaReward: 20,
    description: '違法留下的刑事紀錄，讓你一次次在履歷表「有無前科」與信用審查前碰壁。',
    epilogue: '法律的刑期終有盡頭，但重建社會信任卻要花上數倍的時間與代價。',
  },
  {
    id: 'end_corrupt_tycoon',
    titlePrefix: '權力反噬',
    subtitle: '把公權力當成私囊，最終面臨沒收與無盡官司',
    category: '暗影',
    karmaReward: 20,
    description: '貪污與政商勾結讓你身敗名裂，不法所得依法遭到查扣沒收，後半生在法院與輿論譴責中度過。',
    epilogue: '曾經阿諛奉承的樁腳與廠商早已鳥獸散，留下的只有厚厚的起訴書與再也洗不掉的社會罵名。',
  },
  {
    id: 'end_impeached_politician',
    titlePrefix: '貪腐入獄',
    subtitle: '伸手拿回扣的那一刻，代價早已寫在卷宗裡',
    category: '暗影',
    karmaReward: 30,
    description: '工程回扣與洗錢案被廉政署收網起訴，從議會殿堂直接走進看守所。',
    epilogue: '新聞台循環播放你上囚車的畫面，昔日樁腳全數切割，只剩鐵窗裡的漫長刑期。',
  },
  {
    id: 'end_prison_life',
    titlePrefix: '鐵窗歲月',
    subtitle: '跨過紅線的那一刻，自由就成了奢侈品',
    category: '暗影',
    karmaReward: 30,
    description: '觸犯重罪讓你直接面對司法最嚴厲的制裁。',
    epilogue: '透過高牆上的小鐵窗望著天空，你終於明白「自由，是失去後才懂的代價」。',
  },
  {
    id: 'end_same_sex_bliss',
    titlePrefix: '彩虹相守',
    subtitle: '跨越世俗與偏見，牽手走過半世紀',
    category: '正道',
    karmaReward: 45,
    description: '你們歷經出櫃陣痛與社會考驗，在台灣同婚法制下彼此扶持，把愛活成了最動人的日常。',
    epilogue: '七十多歲的夕陽下，你們依然緊握著彼此長滿皺紋的手，笑著慶幸當年沒有因為畏懼眼光而放開對方。',
  },
  {
    id: 'end_single_free',
    titlePrefix: '獨行自在',
    subtitle: '不為世俗妥協，把一生完整活給自己',
    category: '平淡',
    karmaReward: 35,
    description: '你選擇了獨立自主的單身人生，妥善規劃資產、健康與老友圈，自在走完無悔的旅程。',
    epilogue: '旅行相簿裡貼滿了世界各地的車票與老友的合照。原來一個人也能活得如此豐盛而從容。',
  },
  {
    id: 'end_health_collapse',
    titlePrefix: '燈枯油盡',
    subtitle: '身體發出的求救訊號，你一次也沒有聽進去',
    category: '暗影',
    karmaReward: 30,
    description: '長期惡習、成癮或無止盡透支，讓生命提早亮起紅燈。',
    epilogue: '加護病房監視器發出規律卻冰冷的嗶嗶聲，你想再吸一口自由空氣卻已耗盡力氣。',
  },
];

const DOMAIN_FLAVOR: Record<CareerDomain, { label: string; tag: string; suffix: string }> = {
  tech: { label: '科技工程界', tag: '矽島編年', suffix: '在程式碼與晶圓之間寫下結局' },
  medical: { label: '醫療生技界', tag: '白袍印記', suffix: '在生老病死的現場見證人性' },
  law_pol: { label: '法政公共界', tag: '天平與權柄', suffix: '在法條與選票的拉扯中定調一生' },
  biz: { label: '商業金融界', tag: '商海浮沉', suffix: '在資本與信用的博弈裡結算人生' },
  creative: { label: '文創媒體界', tag: '光影筆墨', suffix: '用作品與鏡頭記錄了自己的時代' },
  trades: { label: '技職餐飲界', tag: '匠心煙火', suffix: '憑雙手與汗水在人間留下實跡' },
  public: { label: '軍警公職界', tag: '制服榮辱', suffix: '在紀律與體制內走完半生' },
  shadow: { label: '街頭灰色界', tag: '霓虹暗影', suffix: '在法律邊緣的江湖裡嚐盡冷暖' },
};

const DOMAINS = Object.keys(DOMAIN_FLAVOR) as CareerDomain[];

// 16 原型 × 8 大領域 = 128 種具唯一 ID 的結局
export const ENDINGS: EndingDef[] = ARCHETYPES.flatMap((arch) =>
  DOMAINS.map((dom) => {
    const df = DOMAIN_FLAVOR[dom];
    return {
      id: `${arch.id}__${dom}`,
      title: `${df.tag}・${arch.titlePrefix}`,
      subtitle: `${df.label}｜${arch.subtitle}`,
      category: arch.category,
      karmaReward: arch.karmaReward,
      description: `${arch.description}（${df.suffix}）`,
      epilogue: arch.epilogue,
    };
  }),
);

export function composeCausalEpilogue(ending: EndingDef, state: GameState): string {
  const careerName = getCareerName(state);
  const origin = weaveOriginSummary(state);
  const youth = weaveChildhoodEcho(state);
  const family = weaveFamilyContext(state);
  return `${ending.epilogue}\n\n【本輪因果總結】你${origin}，${youth}；成年後從事【${careerName}】，${family}。`;
}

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
    id: 'ach_clean_pol',
    title: '政壇清流',
    description: '踏入政壇並達成「清流典範」結局。',
    icon: '🏛️',
    check: (_s, eid) => eid.startsWith('end_clean_statesman__'),
  },
  {
    id: 'ach_corrupt_fall',
    title: '貪腐警鐘',
    description: '因收受回扣或政商勾結觸發「貪腐入獄」或「政商巨鱷」結局。',
    icon: '🚨',
    check: (_s, eid) =>
      eid.startsWith('end_impeached_politician__') || eid.startsWith('end_corrupt_tycoon__'),
  },
  {
    id: 'ach_model_student',
    title: '模範學霸',
    description: '學識專業達到 80 以上並走上正道結局。',
    icon: '🎓',
    check: (s, eid) =>
      s.stats.skill >= 80 &&
      (eid.startsWith('end_golden_partner__') ||
        eid.startsWith('end_industry_leader__') ||
        eid.startsWith('end_mentor_legacy__') ||
        eid.startsWith('end_clean_statesman__')),
  },
  {
    id: 'ach_clean_record',
    title: '清白一生',
    description: '走完完整人生且從未留下前科紀錄，守住法律底線。',
    icon: '📜',
    check: (s) => !s.items.includes('criminal_record') && s.stats.shadow < 35,
  },
  {
    id: 'ach_prodigal_return',
    title: '浪子回頭金不換',
    description: '達成「浪子回頭」救贖結局。',
    icon: '🌅',
    check: (_s, eid) => eid.startsWith('end_redemption__'),
  },
  {
    id: 'ach_say_no_drugs',
    title: '拒絕毒害',
    description: '在暗影誘惑事件中堅決拒絕毒品並守住底線。',
    icon: '🛡️',
    check: (s) => Boolean(s.flags.refused_drugs),
  },
  {
    id: 'ach_millionaire',
    title: '白手起家',
    description: '結局時擁有超過 NT$3,000,000 現金資產。',
    icon: '💎',
    check: (s) => s.stats.cash >= 3000000,
  },
];
