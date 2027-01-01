import type { StoryNode } from '../../types/game';
import { weaveChildhoodEcho, weaveOriginSummary } from '../../engine/narrativeWeaver';

// ───────────────── 獨立專線：江湖暗影之路（28歲 → 68歲廟口終章） ─────────────────
export const ROUTE_UNDERWORLD_NODES: StoryNode[] = [
  {
    id: 'n_uw_turf_war',
    age: 28,
    stageLabel: '江湖地盤・28歲',
    bg: 'temple',
    speaker: '阿豪哥',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '在地下世界打滾幾年後，你已成了阿豪哥最信任的左右手。外縣市幫派企圖插旗本地夜市與工程圍事，阿豪哥把鐵棍與談判桌的選擇權交給了你。',
    choices: [
      {
        id: 'c_uwt_nego',
        label: '【街頭生存／清晰口才】用利益分帳談判擺平衝突，避免流血驚動警方',
        hint: '現金 +400,000、暗影 +12、阿豪哥好感 +15',
        effects: { stats: { cash: 400000, shadow: 12 }, companions: { brother_hao: 15 } },
        next: 'n_uw_launder_or_wash',
      },
      {
        id: 'c_uwt_fight',
        label: '帶十幾台車直接去對方場子砸店立威，打出名號！',
        hint: '現金 +600,000、暗影 +22、健康 -12、被刑事局列為治平對象',
        effects: {
          stats: { cash: 600000, shadow: 22, hp: -12, rep: -18 },
          companions: { brother_hao: 20 },
          setFlags: { police_target: true },
        },
        next: 'n_uw_launder_or_wash',
      },
    ],
  },
  {
    id: 'n_uw_launder_or_wash',
    age: 35,
    stageLabel: '漂白或沉淪・35歲',
    bg: 'banquet',
    speaker: '阿豪哥',
    portrait: 'brother_hao',
    mood: 'dark',
    text: '三十五歲的你手裡握著不少灰錢，但看著身邊年輕小弟一個個被抓去關，你開始思考：要把錢拿去開正當餐廳／車行徹底洗白，還是繼續做更大的地下博弈？',
    choices: [
      {
        id: 'c_uwl_wash',
        label: '收手金盆洗手！把資金轉成正當餐飲與修車廠，不再碰違法生意',
        hint: '現金 -300,000、聲望 +22、暗影 -20、開啟「浪子回頭」契機',
        effects: {
          stats: { cash: -300000, rep: 22, shadow: -20 },
          setFlags: { redeemed: true, gang_boss_path: false },
        },
        next: 'n_uw_aging_boss',
      },
      {
        id: 'c_uwl_pol',
        label: '「漂白從政！」結合宮廟與地方角頭動員力，直接轉戰政壇選議員！',
        hint: '現金 -200,000、直接切入「從政專線」直到終老！',
        effects: {
          stats: { cash: -200000, shadow: 8 },
          setFlags: { entered_politics: true, gray_politician_start: true },
        },
        next: 'n_pol_campaign',
      },
      {
        id: 'c_uwl_gamble',
        label: '全面擴大線上地下博弈水房，日進斗金停不下來',
        hint: '現金 +2,500,000、暗影 +25、幾乎必遭大掃黑收網！',
        effects: {
          stats: { cash: 2500000, shadow: 25, rep: -22 },
          setFlags: { gang_boss_path: true, police_target: true },
        },
        next: 'n_uw_police_sweep',
      },
    ],
  },
  {
    id: 'n_uw_police_sweep',
    age: 43,
    stageLabel: '全國大掃黑・43歲',
    bg: 'prison',
    speaker: '刑事局隊長',
    portrait: 'police',
    mood: 'dark',
    text: '凌晨四點，霹靂小組破門而入！「不許動！你涉嫌組織犯罪條例與經營地下博弈，全案收網！」身邊小弟早已鳥獸散。',
    choices: [
      {
        id: 'c_uwp_prison',
        label: '證據確鑿遭判處重刑，這輩子最精華的歲月全交代在鐵窗裡',
        hint: '觸發「鐵窗歲月・法律制裁」結局',
        effects: {
          stats: { rep: -30, shadow: 15 },
          addItems: ['criminal_record'],
          setFlags: { early_prison_end: true },
        },
        next: 'ENDING',
      },
      {
        id: 'c_uwp_witness',
        label: '咬牙配合檢警交出帳冊轉污點證人換取減刑，出獄後徹底遠離江湖',
        hint: '現金歸零、阿豪哥好感 -60、獲得「前科紀錄」',
        effects: {
          stats: { cash: -1500000, rep: 5, shadow: -15, hp: -10 },
          companions: { brother_hao: -60 },
          addItems: ['criminal_record'],
          setFlags: { gang_boss_path: true },
        },
        next: 'n_uw_aging_boss',
      },
    ],
  },
  {
    id: 'n_uw_aging_boss',
    age: 56,
    stageLabel: '江湖暮色・56歲',
    bg: 'temple',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'dark',
    text: (s) =>
      s.flags.redeemed
        ? '五十六歲的你守著自己親手經營的小店，偶爾收留幾個迷途的中輟少年學技術。你比誰都清楚，走出那座廟埕有多不容易。'
        : '五十六歲，年輕時拼酒熬夜與挨打留下的舊傷全找上門了。昔日稱兄道弟的人非死即關，偌大的廟埕顯得格外冷清。',
    choices: [
      {
        id: 'c_uwab_repent',
        label: '去警局與社區分享自己的反毒反幫派真實經歷，拉一把下一個孩子',
        hint: '聲望 +18、暗影 -15、有機會觸發救贖結局',
        effects: { stats: { rep: 18, shadow: -15 }, setFlags: { redeemed: true } },
        next: 'n_uw_final_sunset',
      },
      {
        id: 'c_uwab_stay',
        label: '點起一根菸看著香爐煙霧：「出來混，總是要還的。」',
        hint: '走向江湖終章',
        effects: { stats: { hp: -8 } },
        next: 'n_uw_final_sunset',
      },
    ],
  },
  {
    id: 'n_uw_final_sunset',
    age: 68,
    stageLabel: '廟口終章・68歲',
    bg: 'temple',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'dark',
    text: (s) =>
      `六十八歲的傍晚，廟口紅燈籠一盞盞亮起。你${weaveOriginSummary(s)}，${weaveChildhoodEcho(s)}；這半生在江湖與法律邊緣浮沉，如今終於來到最後的結算時刻。`,
    choices: [
      {
        id: 'c_uwfs_end',
        label: '熄掉手中最後一根菸，面對自己的人生結局',
        hint: '查看江湖專屬結局',
        effects: {},
        next: 'ENDING',
      },
    ],
  },
];
