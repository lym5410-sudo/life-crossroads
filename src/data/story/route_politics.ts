import type { StoryNode } from '../../types/game';
import { getCareerName, weaveChildhoodEcho, weaveOriginSummary } from '../../engine/narrativeWeaver';

// ───────────────── 獨立專線：從政之路（30歲參選 → 75歲政壇終章） ─────────────────
export const ROUTE_POLITICS_NODES: StoryNode[] = [
  {
    id: 'n_pol_grassroots',
    age: 32,
    stageLabel: '從政起點・基層服務・32歲',
    bg: 'parliament',
    speaker: '服務處主任',
    portrait: 'protagonist',
    mood: 'hopeful',
    text: (s) =>
      `踏入政壇後，你在地方開了第一間選民服務處。${
        s.flags.gray_politician_start
          ? '靠著地方樁腳與商界人脈，你的服務處門庭若市，但上門拜託的大多是「喬罰單」與「喬建照」。'
          : '沒有大財團奧援的你，每天清晨站在市場與路口握手拜票，一點一滴累積基層口碑。'
      }今天同時有兩件陳情案擺在桌上。`,
    choices: [
      {
        id: 'c_pg_road',
        label: '親自帶隊會勘老舊社區排水與人行道安全，盯緊公部門修繕',
        hint: '聲望 +12、體力 -6、現金 -30,000（服務處開銷）',
        effects: { stats: { rep: 12, hp: -6, cash: -30000 }, setFlags: { pol_grassroots_clean: true } },
        next: 'n_pol_family_balance',
      },
      {
        id: 'c_pg_favor',
        label: '幫贊助商的違建案向建管處施壓關說，換取五十萬政治獻金',
        hint: '現金 +500,000、暗影 +16、聲望 -12',
        effects: {
          stats: { cash: 500000, shadow: 16, rep: -12 },
          setFlags: { corrupt_politician: true },
        },
        next: 'n_pol_family_balance',
      },
      {
        id: 'c_pg_both',
        label: '公開場合替弱勢發聲賺聲量，私底下照樣幫樁腳處理灰色案件',
        hint: '現金 +250,000、暗影 +10、聲望 +4',
        effects: { stats: { cash: 250000, shadow: 10, rep: 4 } },
        next: 'n_pol_family_balance',
      },
    ],
  },
  {
    id: 'n_pol_family_balance',
    age: 35,
    stageLabel: '政壇與私生活・35歲',
    bg: 'banquet',
    speaker: '伴侶／幕僚',
    portrait: 'su_yuqing',
    mood: 'tense',
    text: (s) => {
      if (s.flags.same_sex_partner) {
        return `跑攤、紅白帖與議會質詢佔滿了你的生活。身為公開或低調的同性伴侶，保守派選民與對手開始拿你的感情生活做文章，${s.flags.partner_name || '伴侶'}也承受著巨大的輿論壓力。`;
      }
      if (s.flags.in_relationship) {
        return `每天清晨六點出門送車、半夜十二點才結束應酬回家。${s.flags.partner_name || '伴侶'}看著滿桌冷掉的飯菜，問你：「我們還要不要結婚成家？還是你的另一半其實是選票？」`;
      }
      return '單身從政的你把全部時間都奉獻給選區與議會，但對手竟造謠攻擊你「連家庭都沒有，怎麼懂市民的苦」，媒體也成天追問你的感情狀態。';
    },
    choices: [
      {
        id: 'c_pfb_marry',
        label: '【有伴侶】公開承諾並完成結婚登記，約定每週日絕不排行程留給家庭',
        hint: '需戀愛中｜現金 -120,000、聲望 +10、標記「已婚」',
        condition: (s) => Boolean(s.flags.in_relationship),
        hideWhenLocked: true,
        effects: {
          stats: { cash: -120000, rep: 10 },
          setFlags: { married: true },
        },
        next: 'n_pol_campaign',
      },
      {
        id: 'c_pfb_split',
        label: '【有伴侶】承認政治這條路太殘酷，不願拖累對方而忍痛協議分手',
        hint: '需戀愛中｜體力 -6、專心衝刺政治事業',
        condition: (s) => Boolean(s.flags.in_relationship),
        hideWhenLocked: true,
        effects: {
          stats: { hp: -6 },
          setFlags: { in_relationship: false, married: false },
        },
        next: 'n_pol_campaign',
      },
      {
        id: 'c_pfb_single_proud',
        label: '正面回應媒體：「單身不代表不懂民生，我把市民當家人！」',
        hint: '聲望 +10、習得「清晰口才」',
        effects: { stats: { rep: 10 }, addSkills: ['eloquence'] },
        next: 'n_pol_campaign',
      },
    ],
  },
  {
    id: 'n_pol_campaign',
    age: 39,
    stageLabel: '議員／立委選戰・39歲',
    bg: 'parliament',
    speaker: '競選總幹事',
    portrait: 'protagonist',
    mood: 'tense',
    text: '挑戰縣市議員／立法委員大選進入最後倒數！看板、造勢晚會與宣傳車每天都在燒錢。財團老闆提著兩個裝滿現金的茶葉禮盒走進辦公室，暗示「當選後護航土地開發案，這筆經費免還」。',
    choices: [
      {
        id: 'c_polc_clean',
        label: '當場把禮盒推出門外！堅持公開透明小額募款與政見辯論',
        hint: '現金 -150,000、聲望 +16、暗影 -10',
        effects: { stats: { cash: -150000, rep: 16, shadow: -10 }, setFlags: { clean_campaign: true } },
        next: 'n_pol_media_smear',
      },
      {
        id: 'c_polc_black',
        label: '收下茶葉禮盒並透過樁腳撒錢固樁，先拿下席次再說',
        hint: '現金 +1,800,000、暗影 +22、聲望 -14',
        effects: { stats: { cash: 1800000, shadow: 22, rep: -14 }, setFlags: { corrupt_politician: true } },
        next: 'n_pol_media_smear',
      },
    ],
  },
  {
    id: 'n_pol_media_smear',
    age: 41,
    stageLabel: '議會抹黑攻防・41歲',
    bg: 'parliament',
    speaker: '媒體記者',
    portrait: 'protagonist',
    mood: 'tense',
    text: '對手陣營在選前關鍵時刻買下新聞版面與網軍側翼，把你過去的出身背景或私生活斷章取義瘋狂抹黑！',
    choices: [
      {
        id: 'c_polm_clarify',
        label: '召開直播記者會攤開所有單據與證據澄清，並依法提告誹謗',
        hint: '現金 -80,000、聲望 +12、習得「法律常識」',
        effects: { stats: { cash: -80000, rep: 12 }, addSkills: ['law_sense'] },
        next: 'n_pol_faction_dinner',
      },
      {
        id: 'c_polm_mud',
        label: '砸重金請公關公司反挖對手外遇與黑料，互潑髒水比誰更狠',
        hint: '現金 -300,000、暗影 +14、聲望 -8',
        effects: { stats: { cash: -300000, shadow: 14, rep: -8 } },
        next: 'n_pol_faction_dinner',
      },
    ],
  },
  {
    id: 'n_pol_faction_dinner',
    age: 44,
    stageLabel: '派系招待所・44歲',
    bg: 'banquet',
    speaker: '地方派系大老',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '當選進入議會後，高級招待所包廂內酒酣耳熱，幾位地方大老與建商端著威士忌走過來：「議員，下週審查都更容積獎勵與砂石標案，只要你點頭，大家都是自己人。」',
    choices: [
      {
        id: 'c_polf_refuse',
        label: '「抱歉，公眾利益不能在酒桌上喬。」起身提前離席',
        hint: '聲望 +14、暗影 -10',
        effects: { stats: { rep: 14, shadow: -10 } },
        next: 'n_pol_power_test',
      },
      {
        id: 'c_polf_join',
        label: '豪氣乾杯笑納對方好意，正式融入派系利益共犯結構',
        hint: '現金 +800,000、暗影 +18、聲望 -14',
        effects: { stats: { cash: 800000, shadow: 18, rep: -14 }, setFlags: { corrupt_politician: true } },
        next: 'n_pol_power_test',
      },
    ],
  },
  {
    id: 'n_pol_power_test',
    age: 47,
    stageLabel: '權力與貪腐考驗・47歲',
    bg: 'parliament',
    speaker: '營建廠商代表',
    portrait: 'senpai_wu',
    mood: 'dark',
    legalNote: '《貪污治罪條例》規定公務員或民代收受賄賂、護航圖利者，最重可處無期徒刑或七年以上有期徒刑，且所有不法所得依法全數沒收。',
    text: '你成為委員會召集人，手握數十億預算審查大權。建商送來偷工減料的校舍耐震工程追加預算並承諾三成回扣；同時吹哨者把黑心食安工廠的證據塞進你信箱。',
    choices: [
      {
        id: 'c_polp_reform',
        label: '嚴審凍預算、召開記者會揭發黑心工廠並推動陽光透明法案',
        hint: '聲望 +22、暗影 -14、體力 -8',
        effects: { stats: { rep: 22, shadow: -14, hp: -8 }, setFlags: { corrupt_politician: false } },
        next: 'n_pol_minister_or_mayor',
      },
      {
        id: 'c_polp_kickback',
        label: '護航預算過關收下回扣，順手替財團壓下食安新聞',
        hint: '暗影 +28、聲望 -28｜將觸發廉政署拂曉搜索與貪污起訴！',
        effects: { stats: { shadow: 28, rep: -28 }, setFlags: { corrupt_politician: true } },
        next: 'n_pol_anti_corruption',
      },
    ],
  },
  {
    id: 'n_pol_anti_corruption',
    age: 49,
    stageLabel: '廉政署拂曉搜索・49歲',
    bg: 'court',
    speaker: '特偵檢察官',
    portrait: 'police',
    mood: 'dark',
    legalNote: '法律之前人人平等，貪污罪犯無法靠金錢擺平刑責；除褫奪公權、喪失政治前途外，所有不法所得均依法查扣沒收。',
    text: '清晨六點，廉政署與檢察官持搜索票直接破門：「你涉嫌貪污治罪條例收受工程回扣與洗錢，所有不法金流帳戶已全面凍結！」媒體 SNG 車已經包圍了你家樓下。',
    choices: [
      {
        id: 'c_polac_jail',
        label: '拒不認罪且試圖串證，遭法院裁定羈押禁見並重判入獄定讞',
        hint: '不法所得沒收、直接進入「貪腐入獄・身敗名裂」結局',
        effects: {
          stats: { rep: -35, shadow: 20, cash: -2000000 },
          addItems: ['criminal_record'],
          setFlags: { impeached_prison: true },
        },
        next: 'ENDING',
      },
      {
        id: 'c_polac_confess',
        label: '坦白認罪並全數繳回犯罪所得，辭去公職、服刑出獄後面對社會譴責',
        hint: '褫奪公權、資產依法沒收、留下前科紀錄',
        effects: {
          stats: { cash: -2000000, rep: -25, shadow: -5, hp: -10 },
          addItems: ['criminal_record'],
          setFlags: { corrupt_politician: true },
        },
        next: 'n_pol_retire_legacy',
      },
    ],
  },
  {
    id: 'n_pol_minister_or_mayor',
    age: 54,
    stageLabel: '問鼎高峰・54歲',
    bg: 'parliament',
    speaker: '政黨主席',
    portrait: 'senpai_wu',
    mood: 'hopeful',
    text: '憑藉多年問政實力與聲望，你受邀角逐「縣市長／部會首長」大位，站上權力金字塔頂端。這一次，你想留下怎樣的執政政績？',
    choices: [
      {
        id: 'c_pmm_welfare',
        label: '全力推動社會住宅、校園輔導與長照 3.0，不計毀譽改革',
        hint: '聲望 +18、體力 -10、現金 -100,000',
        effects: { stats: { rep: 18, hp: -10, cash: -100000 } },
        next: 'n_pol_retire_legacy',
      },
      {
        id: 'c_pmm_economy',
        label: '大舉招商引資建科學園區與捷運建設，帶動地方繁榮',
        hint: '聲望 +12、學識 +8、現金 +300,000',
        effects: { stats: { rep: 12, skill: 8, cash: 300000 } },
        next: 'n_pol_retire_legacy',
      },
    ],
  },
  {
    id: 'n_pol_retire_legacy',
    age: 63,
    stageLabel: '卸任政壇・63歲',
    bg: 'parliament',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: (s) =>
      s.flags.corrupt_politician
        ? '六十三歲這年，你從幕後政商網絡徹底退下。雖然衣食無憂，但政黨輪替的風聲總讓你夜裡睡不安穩。'
        : '六十三歲這年，你正式交棒給年輕世代卸任公職。走出議會／市府大門時，許多里民與昔日助理排成兩列向你鼓掌致意。',
    choices: [
      {
        id: 'c_prl_teach',
        label: '應邀到大學開公共政策講座，並成立青年從政培力基金會',
        hint: '聲望 +12、現金 -150,000',
        effects: { stats: { rep: 12, cash: -150000 } },
        next: 'n_pol_elder_memoir',
      },
      {
        id: 'c_prl_quiet',
        label: '徹底遠離鎂光燈與政治口水，搬去海邊小鎮養生休息',
        hint: '健康 +12',
        effects: { stats: { hp: 12 } },
        next: 'n_pol_elder_memoir',
      },
    ],
  },
  {
    id: 'n_pol_elder_memoir',
    age: 70,
    stageLabel: '政壇回憶錄・70歲',
    bg: 'bedroom',
    speaker: '出版社編輯',
    portrait: 'protagonist',
    mood: 'warm',
    text: '七十歲這年，出版社找上門希望替你撰寫政壇回憶錄，記錄你從基層一路走到權力中心的秘辛與抉擇。',
    choices: [
      {
        id: 'c_pem_truth',
        label: '誠實寫下每一場選戰的掙扎、錯誤與初衷，留給後人借鏡',
        hint: '聲望 +10、學識 +5',
        effects: { stats: { rep: 10, skill: 5 } },
        next: 'n_pol_final_sunset',
      },
      {
        id: 'c_pem_burn',
        label: '「功過留給歷史評斷吧！」婉拒出書，把陳年筆記收進箱底',
        hint: '平靜迎接晚年',
        effects: { stats: { hp: 4 } },
        next: 'n_pol_final_sunset',
      },
    ],
  },
  {
    id: 'n_pol_final_sunset',
    age: 75,
    stageLabel: '政壇人生終章・75歲',
    bg: 'seaside',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'warm',
    text: (s) =>
      `七十五歲的黃昏，海風吹過你銀白的頭髮。你${weaveOriginSummary(s)}，${weaveChildhoodEcho(s)}；曾任【${getCareerName(s)}】，並在三十歲那年毅然踏入政壇、一路走到卸任終老。${
        s.flags.corrupt_politician
          ? '權力與金錢曾讓你迷失，如今一切喧囂都已遠去。'
          : '你用半輩子守住了對選民的承諾，無愧於胸前曾戴過的那枚徽章。'
      }`,
    choices: [
      {
        id: 'c_pfs_end',
        label: '闔上雙眼，迎接屬於政治家的人生總結',
        hint: '查看政壇專屬結局',
        effects: {},
        next: 'ENDING',
      },
    ],
  },
];
