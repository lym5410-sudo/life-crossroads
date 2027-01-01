import type { StoryNode } from '../../types/game';
import { weaveChildhoodEcho, weaveOriginSummary } from '../../engine/narrativeWeaver';

// ───────────────── 獨立專線：違法堂口與警世之路（28歲 → 68歲） ─────────────────
export const ROUTE_UNDERWORLD_NODES: StoryNode[] = [
  {
    id: 'n_uw_turf_war',
    age: 28,
    stageLabel: '幫派利益衝突・28歲',
    bg: 'temple',
    speaker: '阿豪',
    portrait: 'brother_hao',
    mood: 'dark',
    legalNote: '參與幫派聚眾鬥毆、砸店或恐嚇取財，觸犯《刑法》妨害秩序、傷害、毀損及《組織犯罪防制條例》，出事時往往由基層替主謀背鍋承擔刑責與鉅額賠償。',
    text: '在不良堂口打滾幾年後，你逐漸看清所謂「義氣」背後的利益交換。另一派幫派企圖搶奪地盤，阿豪要你帶頭去對方店面滋事，甚至暗示「出了事兄弟會幫你找律師」。',
    choices: [
      {
        id: 'c_uwt_nego',
        label: '看穿這是要你去當替死鬼，設法用談判拖延並尋找脫身機會',
        hint: '暗影 +6、避免直接犯下重傷害罪',
        effects: { stats: { shadow: 6 }, companions: { brother_hao: 5 } },
        next: 'n_uw_launder_or_wash',
      },
      {
        id: 'c_uwt_fight',
        label: '意氣用事帶人去砸店滋事，結果被監視器拍下遭判刑與賠償！',
        hint: '現金 -180,000（民事和解賠償）、健康 -14、聲望 -20、被列為警方重點查緝對象',
        effects: {
          stats: { cash: -180000, shadow: 22, hp: -14, rep: -20 },
          addItems: ['criminal_record'],
          setFlags: { police_target: true },
        },
        next: 'n_uw_launder_or_wash',
      },
    ],
  },
  {
    id: 'n_uw_launder_or_wash',
    age: 35,
    stageLabel: '自首覺醒或繼續沉淪・35歲',
    bg: 'banquet',
    speaker: '阿豪',
    portrait: 'brother_hao',
    mood: 'dark',
    legalNote: '依《刑法》沒收新制與《洗錢防制法》，所有犯罪所得無論如何轉移都將依法全數沒收追徵，絕無「靠黑錢無痛洗白」的可能；唯有主動自首與面對司法才是真正回頭路。',
    text: '三十五歲的你看著身邊同夥一個個入獄、家破人亡，終於明白不法之路沒有盡頭。檢警也已開始追查堂口金流，現在你面臨最後的分岔。',
    choices: [
      {
        id: 'c_uwl_wash',
        label: '主動向檢警自首、依法繳回不法所得並接受職訓，徹底金盆洗手！',
        hint: '現金大幅沒收歸零、聲望 +22、暗影 -25、開啟「浪子回頭」契機',
        effects: {
          stats: { cash: -400000, rep: 22, shadow: -25 },
          setFlags: { redeemed: true, gang_boss_path: false },
        },
        next: 'n_uw_aging_boss',
      },
      {
        id: 'c_uwl_pol',
        label: '企圖靠地方勢力參選漂白，結果剛投入選戰就面臨嚴格檢視與抹黑',
        hint: '現金 -250,000、進入「從政專線」面對更嚴厲的社會與司法考驗',
        effects: {
          stats: { cash: -250000, shadow: 10 },
          setFlags: { entered_politics: true, gray_politician_start: true },
        },
        next: 'n_pol_campaign',
      },
      {
        id: 'c_uwl_gamble',
        label: '不顧警告繼續經營地下博弈水房，執迷不悟',
        hint: '暗影 +25、聲望 -22｜必遭全國大掃黑專案破門收網！',
        effects: {
          stats: { shadow: 25, rep: -22 },
          setFlags: { gang_boss_path: true, police_target: true },
        },
        next: 'n_comp_li_ultimatum',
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
    legalNote: '《組織犯罪防制條例》明定發起、主持或參與犯罪組織最高可處十年以下有期徒刑，並得併科高額罰金與強制沒收全部不法所得。',
    text: '凌晨四點，霹靂小組破門而入！「不許動！你涉嫌組織犯罪條例與經營地下博弈，全部帳戶與不法所得依法查扣！」昔日喊你兄弟的人早已鳥獸散。',
    choices: [
      {
        id: 'c_uwp_prison',
        label: '證據確鑿遭判處重刑，這輩子最精華的歲月全交代在鐵窗裡',
        hint: '觸發「鐵窗歲月・法律制裁」結局',
        effects: {
          stats: { rep: -30, shadow: 15, cash: -1000000 },
          addItems: ['criminal_record'],
          setFlags: { early_prison_end: true },
        },
        next: 'ENDING',
      },
      {
        id: 'c_uwp_witness',
        label: '認罪繳回所有犯罪所得並配合檢警瓦解集團，服刑出獄後徹底遠離不法',
        hint: '犯罪所得全數沒收、留下前科紀錄、出獄重新面對社會',
        effects: {
          stats: { cash: -1500000, rep: 5, shadow: -15, hp: -12 },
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
    stageLabel: '醒悟與代價・56歲',
    bg: 'alley',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'dark',
    text: (s) =>
      s.flags.redeemed
        ? '五十六歲的你靠雙手守著一間清白的小店，偶爾去少年觀護所與校園分享自己的真實教訓。你比誰都清楚，走出那條錯路有多不容易。'
        : '五十六歲，年輕時熬夜、菸酒與衝突留下的舊傷全找上門了。昔日同夥非死即關，回首半生只剩數不盡的懊悔。',
    choices: [
      {
        id: 'c_uwab_repent',
        label: '走進校園與社區分享反毒、反詐騙與反幫派的真實代價，拉住下一個迷途少年',
        hint: '聲望 +18、暗影 -15、有機會達成救贖結局',
        effects: { stats: { rep: 18, shadow: -15 }, setFlags: { redeemed: true } },
        next: 'n_uw_final_sunset',
      },
      {
        id: 'c_uwab_stay',
        label: '默默承受過去所有選擇帶來的孤寂與健康代價',
        hint: '走向晚年終章',
        effects: { stats: { hp: -8 } },
        next: 'n_uw_final_sunset',
      },
    ],
  },
  {
    id: 'n_uw_final_sunset',
    age: 68,
    stageLabel: '暗巷暮色終章・68歲',
    bg: 'alley',
    speaker: '旁白',
    portrait: 'protagonist',
    mood: 'dark',
    text: (s) =>
      `六十八歲的傍晚，巷口路燈一盞盞亮起。你${weaveOriginSummary(s)}，${weaveChildhoodEcho(s)}；這半生深刻見證了「一時走偏、半生償還」的沉重真相，如今來到最後的結算時刻。`,
    choices: [
      {
        id: 'c_uwfs_end',
        label: '停下腳步，面對自己的人生結局',
        hint: '查看結局結算',
        effects: {},
        next: 'ENDING',
      },
    ],
  },
];
