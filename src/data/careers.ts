import type { CareerDef, CareerDomain, GameState, HigherEdLevel } from '../types/game';

export const EDU_LEVEL_ORDER: Record<HigherEdLevel, number> = {
  none: 0,
  hs_voc: 1,
  college: 2,
  top_univ: 3,
  grad_school: 4,
};

export const EDU_LABEL: Record<HigherEdLevel, string> = {
  none: '國中／未完成高中職',
  hs_voc: '高中／高職畢業',
  college: '大學／科大／五專畢業',
  top_univ: '頂尖大學畢業',
  grad_school: '碩博士研究所畢業',
};

export const CAREER_DOMAINS: Record<CareerDomain, { label: string; icon: string; desc: string }> = {
  tech: { label: '科技與工程', icon: '💻', desc: '軟體、半導體、AI 與工程研發' },
  medical: { label: '醫療與生技', icon: '🩺', desc: '醫師、護理、藥師與生技研究' },
  law_pol: { label: '法律與政壇', icon: '⚖️', desc: '律師、檢察官、國會幕僚與民意代表' },
  biz: { label: '商業與金融', icon: '📈', desc: '會計、精算、投顧、電商與企業管理' },
  creative: { label: '文創與媒體', icon: '🎨', desc: '設計、記者、影視、遊戲美術與自媒體' },
  trades: { label: '技職與餐飲', icon: '🔧', desc: '主廚、水電、汽車技師、室內裝修與烘焙' },
  public: { label: '軍警與公職', icon: '🛡️', desc: '警察、消防、教師、公務員與職業軍人' },
  shadow: { label: '基層臨時工與高風險違法陷阱', icon: '⚠️', desc: '無學歷門檻的臨時勞務，以及伴隨刑責與沒收風險的不法陷阱（非正當職業）' },
};

export const CAREERS: CareerDef[] = [
  // 1. 科技與工程 (7)
  { id: 'c_ai_architect', name: 'AI 演算法架構師', domain: 'tech', salary: 320000, minEdu: 'grad_school', minSkill: 72, preferredTracks: ['star_hs', 'voc_it'], desc: '站在科技最前沿設計大型模型，年薪驚人但極度燒腦。' },
  { id: 'c_ic_designer', name: '半導體 IC 設計工程師', domain: 'tech', salary: 280000, minEdu: 'top_univ', minSkill: 65, preferredTracks: ['star_hs', 'voc_it'], desc: '護國神山核心研發人員，分紅優渥但常態性加班。' },
  { id: 'c_fullstack', name: '全端軟體工程師', domain: 'tech', salary: 160000, minEdu: 'college', minSkill: 46, preferredTracks: ['voc_it', 'star_hs', 'normal_hs'], desc: '負責網站與系統開發，只要技術夠硬就不愁沒工作。' },
  { id: 'c_cybersec', name: '資安滲透測試師', domain: 'tech', salary: 175000, minEdu: 'college', minSkill: 52, forbidCriminalRecord: true, desc: '替企業與政府防堵駭客攻擊，需要極高的誠信與技術。' },
  { id: 'c_qa_tester', name: '軟體品管測試員', domain: 'tech', salary: 95000, minEdu: 'hs_voc', minSkill: 28, desc: '細心找出程式錯誤的守門員，入門門檻相對親民。' },
  { id: 'c_it_support', name: '企業 IT 網管技術員', domain: 'tech', salary: 85000, minEdu: 'hs_voc', minSkill: 24, preferredTracks: ['voc_it'], desc: '維持公司網路與電腦運作的幕後功臣。' },
  { id: 'c_fab_tech', name: '晶圓廠輪班設備員', domain: 'tech', salary: 115000, minEdu: 'hs_voc', minSkill: 25, preferredTracks: ['voc_it', 'voc_mech'], desc: '穿無塵衣日夜輪班，用體力換取穩定高於平均的薪資。' },

  // 2. 醫療與生技 (6)
  { id: 'c_surgeon', name: '外科主治醫師', domain: 'medical', salary: 360000, minEdu: 'top_univ', minSkill: 78, minRep: 45, forbidCriminalRecord: true, desc: '手握手術刀拯救生命，經歷漫長實習後的頂尖殿堂。' },
  { id: 'c_pharmacist', name: '執業藥師', domain: 'medical', salary: 150000, minEdu: 'top_univ', minSkill: 60, forbidCriminalRecord: true, desc: '精準把關用藥安全，工時穩定且受社會敬重。' },
  { id: 'c_biotech_rd', name: '生技新藥研究員', domain: 'medical', salary: 185000, minEdu: 'grad_school', minSkill: 68, desc: '在實驗室研發次世代疫苗與療法。' },
  { id: 'c_nurse', name: '臨床護理師', domain: 'medical', salary: 110000, minEdu: 'college', minSkill: 36, preferredTracks: ['voc_nurse', 'five_year'], desc: '醫療第一線最堅韌的守護者，輪班辛苦但成就感極高。' },
  { id: 'c_physical_therapist', name: '物理治療師', domain: 'medical', salary: 120000, minEdu: 'college', minSkill: 44, desc: '幫助中風與運動傷害患者重新站起來。' },
  { id: 'c_caregiver', name: '長照居家照服員', domain: 'medical', salary: 78000, minEdu: 'none', minSkill: 15, desc: '高齡化社會最急需的照護人力，需要極大耐心與體力。' },

  // 3. 法律與政壇 (7)
  { id: 'c_prosecutor', name: '地檢署檢察官', domain: 'law_pol', salary: 240000, minEdu: 'top_univ', minSkill: 74, minRep: 55, forbidCriminalRecord: true, desc: '代表國家追訴犯罪、對抗貪腐與黑金的正義之劍。' },
  { id: 'c_lawyer', name: '執業律師', domain: 'law_pol', salary: 210000, minEdu: 'top_univ', minSkill: 66, forbidCriminalRecord: true, desc: '在法庭上為當事人辯護，名利雙收但也考驗職業良心。' },
  { id: 'c_legislative_aide', name: '國會法案幕僚', domain: 'law_pol', salary: 110000, minEdu: 'college', minSkill: 48, desc: '撰寫法案與質詢稿，近距離觀察台灣政壇的權力運作。' },
  { id: 'c_paralegal', name: '事務所法務專員', domain: 'law_pol', salary: 95000, minEdu: 'college', minSkill: 38, desc: '協助審閱合約與法律文件，穩健踏實。' },
  { id: 'c_policy_analyst', name: '公共政策研究員', domain: 'law_pol', salary: 135000, minEdu: 'grad_school', minSkill: 60, desc: '為政府與智庫撰寫產業與社會政策報告。' },
  { id: 'c_village_chief', name: '地方里長', domain: 'law_pol', salary: 90000, minEdu: 'hs_voc', minRep: 35, desc: '直接深入巷弄服務里民，許多政治人物的最初起點。' },
  { id: 'c_lobbyist', name: '政商公關說客', domain: 'law_pol', salary: 220000, minEdu: 'college', minSkill: 45, minShadow: 25, desc: '游走於企業與民代之間牽線，報酬驚人但常踩在法律紅線。' },

  // 4. 商業與金融 (7)
  { id: 'c_quant_analyst', name: '投資銀行精算分析師', domain: 'biz', salary: 290000, minEdu: 'grad_school', minSkill: 70, preferredTracks: ['star_hs', 'voc_biz'], desc: '操盤龐大資金與風險模型，勝敗都在毫釐之間。' },
  { id: 'c_cpa', name: '執業會計師', domain: 'biz', salary: 195000, minEdu: 'top_univ', minSkill: 62, forbidCriminalRecord: true, preferredTracks: ['voc_biz'], desc: '替企業查核財報與稅務規劃，不能輕易幫老闆做假帳。' },
  { id: 'c_pm', name: '科技業產品經理 (PM)', domain: 'biz', salary: 165000, minEdu: 'college', minSkill: 50, desc: '協調工程與設計團隊，把商業點子變成爆款產品。' },
  { id: 'c_banker', name: '銀行理財專員', domain: 'biz', salary: 120000, minEdu: 'college', minSkill: 40, forbidCriminalRecord: true, preferredTracks: ['voc_biz'], desc: '銷售基金與保險，面臨業績壓力與客戶信任的拔河。' },
  { id: 'c_ecommerce', name: '跨境電商創業者', domain: 'biz', salary: 145000, minEdu: 'hs_voc', minSkill: 34, preferredTracks: ['voc_biz'], desc: '自己選品、拍廣告與管庫存，盈虧自負的高彈性工作。' },
  { id: 'c_realtor', name: '不動產經紀人', domain: 'biz', salary: 130000, minEdu: 'hs_voc', minSkill: 28, desc: '底薪不高但成交一筆佣金豐厚，非常吃口才與人脈。' },
  { id: 'c_sales_rep', name: '業務代表', domain: 'biz', salary: 95000, minEdu: 'none', minSkill: 20, desc: '跑遍全台拜訪客戶，靠雙腳與誠意拼出業績。' },

  // 5. 文創與媒體 (7)
  { id: 'c_film_director', name: '影視導演／製作人', domain: 'creative', salary: 175000, minEdu: 'college', minSkill: 52, preferredTracks: ['voc_design'], desc: '用鏡頭說故事，熬過低薪助理期後有機會站上金鐘金馬。' },
  { id: 'c_uiux', name: 'UI/UX 互動設計師', domain: 'creative', salary: 140000, minEdu: 'college', minSkill: 44, preferredTracks: ['voc_design', 'voc_it'], desc: '打造流暢好看的數位產品介面，美感與邏輯缺一不可。' },
  { id: 'c_journalist', name: '深度調查記者', domain: 'creative', salary: 105000, minEdu: 'college', minSkill: 45, minRep: 40, desc: '揭發弊案與食安黑幕的第四權，常面臨財團與權貴施壓。' },
  { id: 'c_game_artist', name: '遊戲 3D 美術設計師', domain: 'creative', salary: 115000, minEdu: 'hs_voc', minSkill: 36, preferredTracks: ['voc_design'], desc: '繪製奇幻角色與場景，把熱愛變成職業。' },
  { id: 'c_novelist', name: '全職小說／劇本作家', domain: 'creative', salary: 85000, minEdu: 'hs_voc', minSkill: 38, desc: '自由度極高但收入看天吃飯，需要過人的自律與靈感。' },
  { id: 'c_streamer', name: '全職自媒體創作者', domain: 'creative', salary: 110000, minEdu: 'none', minSkill: 22, desc: '拍片、剪輯與直播互動，在流量焦慮中尋找自己的觀眾。' },
  { id: 'c_print_tech', name: '印刷排版美編人員', domain: 'creative', salary: 75000, minEdu: 'hs_voc', minSkill: 24, preferredTracks: ['voc_design'], desc: '穩定接單排版與海報輸出，作息規律。' },

  // 6. 技職與餐飲 (7)
  { id: 'c_michelin_chef', name: '星級餐廳行政主廚', domain: 'trades', salary: 180000, minEdu: 'hs_voc', minSkill: 48, preferredTracks: ['voc_culinary'], desc: '從學徒切菜熬到掌管整個廚房，用料理征服饕客。' },
  { id: 'c_interior_builder', name: '室內裝修統包師傅', domain: 'trades', salary: 160000, minEdu: 'hs_voc', minSkill: 40, preferredTracks: ['voc_mech', 'voc_design'], desc: '整合木工、泥作與水電，技術扎實年收不輸科技業。' },
  { id: 'c_ev_tech', name: '電動車高壓電技師', domain: 'trades', salary: 130000, minEdu: 'hs_voc', minSkill: 36, preferredTracks: ['voc_mech', 'voc_it'], desc: '掌握新世代電動車維修核心技術，搶手度極高。' },
  { id: 'c_electrician', name: '甲級水電工程師', domain: 'trades', salary: 125000, minEdu: 'none', minSkill: 32, preferredTracks: ['voc_mech', 'voc_it'], desc: '不怕髒累的硬派專業，考取證照後處處搶著要。' },
  { id: 'c_baker', name: '烘焙坊麵包師傅', domain: 'trades', salary: 90000, minEdu: 'hs_voc', minSkill: 26, preferredTracks: ['voc_culinary'], desc: '每天清晨四點揉麵團，在麥香中迎接城市甦醒。' },
  { id: 'c_delivery', name: '全職外送員／貨運司機', domain: 'trades', salary: 85000, minEdu: 'none', minSkill: 10, desc: '工時自由、多勞多得，但風吹日曬且承擔交通風險。' },
  { id: 'c_barista', name: '連鎖餐飲店長', domain: 'trades', salary: 95000, minEdu: 'hs_voc', minSkill: 28, preferredTracks: ['voc_culinary', 'voc_biz'], desc: '管理排班、食材成本與奧客應對。' },

  // 7. 軍警與公職 (7)
  { id: 'c_criminal_detective', name: '刑事局偵查隊長', domain: 'public', salary: 170000, minEdu: 'top_univ', minSkill: 58, minRep: 50, forbidCriminalRecord: true, desc: '警大畢業後投身重大刑案偵辦，與詐騙及黑幫正面交鋒。' },
  { id: 'c_police_officer', name: '基層派出所員警', domain: 'public', salary: 115000, minEdu: 'hs_voc', minSkill: 35, minRep: 35, forbidCriminalRecord: true, desc: '輪班處理車禍、家暴與治安案件，守護街頭的第一道防線。' },
  { id: 'c_firefighter', name: '消防救護隊員', domain: 'public', salary: 120000, minEdu: 'hs_voc', minSkill: 34, minRep: 40, forbidCriminalRecord: true, desc: '衝進火場與救護現場的英雄，需要極強體魄。' },
  { id: 'c_civil_servant', name: '高考三級公務員', domain: 'public', salary: 115000, minEdu: 'college', minSkill: 54, forbidCriminalRecord: true, desc: '通過國家考試捧起鐵飯碗，穩定安穩但需應付公文與民代。' },
  { id: 'c_high_teacher', name: '公立國高中教師', domain: 'public', salary: 125000, minEdu: 'grad_school', minSkill: 60, minRep: 50, forbidCriminalRecord: true, desc: '站在講台上拉住迷途學生，成為像陳老師一樣的引路人。' },
  { id: 'c_career_soldier', name: '職業軍官／士官長', domain: 'public', salary: 120000, minEdu: 'hs_voc', minSkill: 30, forbidCriminalRecord: true, desc: '薪資福利穩定，退役後享有終身俸或輔導轉業。' },
  { id: 'c_postal', name: '郵局投遞士／櫃檯專員', domain: 'public', salary: 88000, minEdu: 'hs_voc', minSkill: 28, forbidCriminalRecord: true, desc: '準時上下班、風評極佳的國營事業職缺。' },

  // 8. 基層臨時工與高風險違法陷阱 (6)
  { id: 'c_night_manager', name: '夜場外圍拉客雜工（高風險）', domain: 'shadow', salary: 58000, minEdu: 'none', minShadow: 30, desc: '日夜顛倒、經常捲入酒客鬥毆與警方臨檢，薪水多半消耗在抽成與罰款。' },
  { id: 'c_debt_collector', name: '非法暴力討債跑腿（違法陷阱）', domain: 'shadow', salary: 62000, minEdu: 'none', minShadow: 35, desc: '觸犯《刑法》恐嚇與強制罪，隨時可能被移送法辦並留下前科。' },
  { id: 'c_gambling_agent', name: '地下博弈機房基層（違法陷阱）', domain: 'shadow', salary: 68000, minEdu: 'none', minShadow: 45, desc: '觸犯《刑法》賭博罪與洗錢罪，表面高抽成實則隨時被查抄沒收所得。' },
  { id: 'c_temple_organizer', name: '不法堂口圍事雜工（違法陷阱）', domain: 'shadow', salary: 55000, minEdu: 'none', minShadow: 28, desc: '被不良分子利用充當衝突人頭，出事時往往由底層獨自背鍋坐牢。' },
  { id: 'c_gray_broker', name: '非法地下匯兌人頭（違法陷阱）', domain: 'shadow', salary: 60000, minEdu: 'none', minShadow: 50, desc: '違反《銀行法》與《洗錢防制法》，不僅重判還面臨鉅額罰金。' },
  { id: 'c_day_laborer', name: '日領臨時粗工（合法基層退路）', domain: 'shadow', salary: 65000, minEdu: 'none', desc: '不問學歷的合法勞力工作，雖然辛苦流汗，但每一分錢都清白踏實。' },
];

export function checkCareerEligibility(
  career: CareerDef,
  state: GameState,
): { ok: boolean; reason?: string } {
  if (EDU_LEVEL_ORDER[state.higherEd] < EDU_LEVEL_ORDER[career.minEdu]) {
    return { ok: false, reason: `需「${EDU_LABEL[career.minEdu]}」以上` };
  }
  if (career.minSkill && state.stats.skill < career.minSkill) {
    return { ok: false, reason: `需學識 ≥ ${career.minSkill}` };
  }
  if (career.minRep && state.stats.rep < career.minRep) {
    return { ok: false, reason: `需聲望 ≥ ${career.minRep}` };
  }
  if (career.minShadow && state.stats.shadow < career.minShadow) {
    return { ok: false, reason: `需暗影 ≥ ${career.minShadow}` };
  }
  if (career.forbidCriminalRecord && state.items.includes('criminal_record')) {
    return { ok: false, reason: '有前科紀錄無法錄用' };
  }
  return { ok: true };
}
