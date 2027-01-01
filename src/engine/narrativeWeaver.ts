import { CAREERS, EDU_LABEL } from '../data/careers';
import {
  FAMILY_STRUCTURE_META,
  FAMILY_WEALTH_META,
  PARENTING_STYLE_META,
} from '../data/metadata';
import type { CareerDomain, GameState } from '../types/game';

export function getCareerObj(state: GameState) {
  return CAREERS.find((c) => c.id === state.careerId) ?? null;
}

export function getCareerName(state: GameState): string {
  return getCareerObj(state)?.name ?? '自由接案／基層工作者';
}

export function getCareerDomain(state: GameState): CareerDomain {
  return getCareerObj(state)?.domain ?? 'trades';
}

export function weaveOriginSummary(state: GameState): string {
  const fam = FAMILY_STRUCTURE_META[state.familyStructure].label;
  const wealth = FAMILY_WEALTH_META[state.familyWealth].label;
  const parent = PARENTING_STYLE_META[state.parentingStyle].label;
  return `出生於「${fam}・${wealth}・${parent}」的環境`;
}

export function weaveChildhoodEcho(state: GameState): string {
  const parts: string[] = [];
  if (state.flags.stood_against_bully) parts.push('小學時曾挺身而出阻止霸凌');
  else if (state.flags.joined_bully) parts.push('小學時曾因從眾而參與過霸凌');

  if (state.flags.kept_wallet) parts.push('曾因一時貪念私吞過路邊拾獲的皮夾');
  else if (state.skills.includes('law_sense')) parts.push('從小就養成守法誠實的習慣');

  if (state.flags.cheated_exam) parts.push('國中段考曾因作弊被抓包記過');
  if (state.flags.school_demerit) parts.push('曾因頂撞師長被記大過並負氣離家');
  if (state.flags.temple_89) parts.push('年少時混跡宮廟陣頭、抽菸喝酒');
  if (state.flags.committed_theft) parts.push('曾因一時衝動犯下偷竊案');
  if (state.flags.scam_mule) parts.push('十八歲時曾誤入詐欺車手陷阱');
  if (state.flags.touched_drugs) parts.push('曾碰觸毒品並進過勒戒觀察');
  if (state.flags.served_prison) parts.push('曾因刑事重罪入獄服刑');

  if (parts.length === 0) {
    return '一路走來安分守己、沒有留下任何違法或偏差紀錄';
  }
  return parts.join('，後來又');
}

export function weaveYouthCareerOpening(state: GameState): string {
  const career = getCareerObj(state);
  const edu = EDU_LABEL[state.higherEd];
  const domain = getCareerDomain(state);
  const genderNote =
    state.gender === 'female'
      ? '身為女性進入這個領域，周遭偶爾傳來質疑體力或專業的聲音，讓你更想證明自己。'
      : '同梯與前輩都在暗中觀察你是否扛得住第一線的壓力。';

  const domainScene: Record<CareerDomain, string> = {
    tech: `憑藉「${edu}」背景成為【${career?.name ?? '科技從業者'}】後，吳前輩把一份牽涉核心架構與上線期限的棘手專案交到你手上。`,
    medical: `頂著「${edu}」歷練踏入醫療現場擔任【${career?.name ?? '醫護人員'}】，高壓的輪班與病患家屬的焦慮天天考驗著你的神經，資深的吳前輩將一樁棘手個案交由你主導。`,
    law_pol: `以「${edu}」資歷擔任【${career?.name ?? '法政從業者'}】後，吳前輩遞給你一份牽涉地方勢力與政商利益的敏感卷宗：「接下這案子會得罪不少人，但做成了你的聲望將大幅躍升。」`,
    biz: `帶著「${edu}」學歷進入商場擔任【${career?.name ?? '商管人員'}】，吳前輩把一個瀕臨虧損的大客戶專案交給你：「救回來，明年就升你！」`,
    creative: `靠著「${edu}」累積的作品進入【${career?.name ?? '文創媒體'}】界，吳前輩把一項極具爭議卻能打響知名度的企劃交給你操刀。`,
    trades: `靠著實打實的技術成為【${career?.name ?? '技職師傅'}】後，前輩吳師傅把一個工期極趕、要求極嚴格的高難度案場交給你全權負責。`,
    public: `通過嚴格考驗成為【${career?.name ?? '軍警公職人員'}】，長官吳前輩把一樁吃力不討好卻攸關民眾權益的專案交給你執行。`,
    shadow: `在【${career?.name ?? '灰色產業'}】打滾的你，憑著過去的街頭歷練被老大吳哥看中，他把一筆風險極高、利潤驚人的地下盤口交給你經手。`,
  };

  const recordNote = state.items.includes('criminal_record')
    ? '（雖然過去的前科紀錄曾讓你飽受白眼，但你總算抓住了這份得來不易的機會。）'
    : '';

  return `${domainScene[domain]}${recordNote}${genderNote}`;
}

export function weaveWorkplaceCrisis(state: GameState): string {
  const careerName = getCareerName(state);
  const domain = getCareerDomain(state);
  const pastCrime =
    state.items.includes('criminal_record') || state.flags.was_delinquent
      ? '想起年輕時曾走偏的代價，你對「紅線」兩字格外敏感。'
      : '過去一路循規蹈矩的你，從沒想過現實職場竟會如此赤裸。';

  if (domain === 'medical') {
    return `三十歲這年，醫院／藥廠爆發醫療器材採購回扣與偽造檢驗報告醜聞。高層暗示只要你身為【${careerName}】配合簽字放行，就能分到鉅額封口費並升職。${pastCrime}`;
  }
  if (domain === 'law_pol' || domain === 'public') {
    return `三十歲這年，單位內部爆發重大採購與工程驗收弊案。長官私下暗示你身為【${careerName}】只要睜一隻眼閉一隻眼簽下假公文，升遷與好處少不了你的。${pastCrime}`;
  }
  if (domain === 'shadow') {
    return `三十歲這年，上頭的黑金帳目出現大窟窿，老大要你身為【${careerName}】當人頭簽下一份假合約並平分這筆黑錢，出事了隨時可能由你頂罪。${pastCrime}`;
  }
  return `三十歲這年，你在【${careerName}】崗位上遇到重大誘惑：公司內部爆發採購回扣與假帳醜聞，高層暗示只要幫忙簽署假驗收單，就能分到一大筆封口費並升任主管。${pastCrime}`;
}

export function weaveFamilyContext(state: GameState): string {
  const partner = String(state.flags.partner_name || '伴侶');
  const items: string[] = [];
  if (state.flags.married) items.push(`與${partner}步入婚姻`);
  else if (state.flags.divorced) items.push(`曾與${partner}走過婚姻但最終離婚`);
  else items.push('選擇了不婚或單身的人生步調');

  if (state.flags.has_child) {
    items.push(state.flags.custody_won ? '並獨自爭取撫養權拉拔孩子長大' : '共同養育下一代');
  }
  if (state.flags.owns_house) items.push('咬牙買下了屬於自己的房子');
  if (state.flags.had_affair) items.push('也曾因一時迷失跨過婚姻紅線');

  return items.join('，');
}

export function weaveMidlifeLayoff(state: GameState): string {
  const careerName = getCareerName(state);
  const familyStr = state.flags.married
    ? `家裡還有${state.flags.has_child ? '伴侶與孩子' : '伴侶'}等著你撐起半邊天`
    : state.flags.divorced && state.flags.custody_won
      ? '身為單親家長的你背後沒有退路，孩子全靠你一個人養'
      : '一個人吃飽全家飽，但中年獨居的焦慮同樣沉重';

  return `四十五歲的產業洗牌來得又急又猛，你原本從事的【${careerName}】面臨劇烈縮編與年齡歧視。${familyStr}。站在這場中年轉職潮前，你決定怎麼走？`;
}

export function weaveFinalSunset(state: GameState): string {
  const careerName = getCareerName(state);
  const origin = weaveOriginSummary(state);
  const youthEcho = weaveChildhoodEcho(state);
  const familyEcho = weaveFamilyContext(state);
  const polEcho = state.flags.entered_politics
    ? state.flags.corrupt_politician
      ? '；也曾踏入政壇並捲入黑金與權力漩渦'
      : '；也曾踏入政壇並試圖用清廉改革留下點什麼'
    : '';

  return `七十五歲的傍晚，海風輕輕吹過防波堤。你（${state.playerName}）坐在長椅上，看著夕陽緩緩沉入海平面。你${origin}，${youthEcho}；出社會後你走過【${careerName}】的歲月，${familyEcho}${polEcho}。這輩子的每一筆選擇，都已刻進你的人生終章——`;
}
