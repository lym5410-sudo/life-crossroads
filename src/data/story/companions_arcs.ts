import type { StoryNode } from '../../types/game';

/**
 * 10 位新增關鍵夥伴專屬故事線（共 22 節，使全遊戲突破 200+ 劇情節點）
 * 涵蓋：阿梅姨、許曼玲、王德華、林宇軒、張凱翔、葉心如、陳思穎、高志偉、何俊豪、李佳穎
 */
export const COMPANION_ARC_NODES: StoryNode[] = [
  // ==================== Ch1 童年：阿梅姨 ====================
  {
    id: 'n_comp_mei_soup',
    age: 8,
    stageLabel: '巷口的那碗熱湯',
    bg: 'alley',
    mood: 'warm',
    speaker: '阿梅姨（巷口雜貨店）',
    portrait: 'grandma_mei',
    text: '放學後下起傾盆大雨，家裡還沒人回來。你在巷口躲雨時，雜貨店的阿梅姨端出一碗熱騰騰的貢丸湯：「孩子，淋濕會感冒，進來寫功課等大人吧。」她總把社區裡沒人接送的孩子當自己孫子疼。',
    choices: [
      {
        id: 'c_mei_help',
        label: '道謝喝完湯，主動幫阿梅姨把淋濕的紙箱搬進店裡',
        effects: {
          stats: { rep: 5, hp: 4 },
          companions: { grandma_mei: 15 },
          setFlags: { mei_bond: true },
        },
        next: 'n_elem_pet',
      },
      {
        id: 'c_mei_quiet',
        label: '乖乖坐在小板凳上把聯絡簿寫完，還跟阿梅姨分享學校趣事',
        effects: {
          stats: { skill: 4, rep: 3 },
          companions: { grandma_mei: 10 },
        },
        next: 'n_elem_pet',
      },
      {
        id: 'c_mei_refuse',
        label: '覺得不好意思又逞強，說聲不用就冒雨衝回家',
        effects: {
          stats: { hp: -6, shadow: 3 },
          companions: { grandma_mei: 2 },
        },
        next: 'n_elem_pet',
      },
    ],
  },
  {
    id: 'n_comp_mei_delivery',
    age: 11,
    stageLabel: '社區的愛心便當',
    bg: 'alley',
    mood: 'warm',
    speaker: '阿梅姨',
    portrait: 'grandma_mei',
    text: '暑假週末，阿梅姨在里民活動中心打包熱便當，準備送給巷尾幾位行動不便的獨居長輩。她笑著問你：「願不願意陪阿姨走一趟？讓你看看社區裡大家是怎麼互相照顧的。」',
    choices: [
      {
        id: 'c_mei_deliver_yes',
        label: '跟著阿梅姨逐戶送餐，聽獨居爺爺奶奶說年輕時的故事',
        effects: {
          stats: { rep: 7, shadow: -4 },
          companions: { grandma_mei: 15 },
          setFlags: { community_heart: true },
        },
        next: 'n_elem_phone',
      },
      {
        id: 'c_mei_deliver_money',
        label: '幫忙整理便當袋換取微薄零用錢，學著靠勞力賺錢',
        effects: {
          stats: { cash: 300, rep: 3 },
          companions: { grandma_mei: 8 },
        },
        next: 'n_elem_phone',
      },
    ],
  },

  // ==================== Ch2 青春：許曼玲、王德華 ====================
  {
    id: 'n_comp_xu_counsel',
    age: 14,
    stageLabel: '輔導室外的陽光',
    bg: 'classroom',
    mood: 'warm',
    speaker: '許曼玲（青少年社工師）',
    portrait: 'xu_manling',
    text: '段考前夕，學校邀請駐校青少年社工師許曼玲來辦情緒工作坊。課後她注意到你眉頭深鎖，溫和地遞給你一張卡片：「壓力大或被同儕排擠時，不代表你很軟弱。需要找人說話，隨時可以來找我。」',
    choices: [
      {
        id: 'c_xu_talk',
        label: '敞開心房聊出課業與家庭的煩惱，學習正確排解情緒',
        effects: {
          stats: { hp: 6, rep: 4, shadow: -6 },
          companions: { xu_manling: 18 },
          addSkills: ['self_control'],
          setFlags: { xu_trust: true },
        },
        next: 'n_jr_mock_fail',
      },
      {
        id: 'c_xu_card',
        label: '禮貌收下聯絡卡片放進鉛筆盒，暫時先自己消化',
        effects: {
          stats: { rep: 2 },
          companions: { xu_manling: 8 },
        },
        next: 'n_jr_mock_fail',
      },
      {
        id: 'c_xu_cold',
        label: '冷冷說「大人只會講大道理」，轉身離開教室',
        effects: {
          stats: { shadow: 6 },
          companions: { xu_manling: -2 },
        },
        next: 'n_jr_mock_fail',
      },
    ],
  },
  {
    id: 'n_comp_xu_outreach',
    age: 16,
    stageLabel: '反霸凌與反詐宣導隊',
    bg: 'campus_night',
    mood: 'tense',
    speaker: '許曼玲',
    portrait: 'xu_manling',
    text: '經歷高中校園衝擊後，許曼玲社工師在校內發起「反霸凌與青少年防詐」宣導，揭露許多中輟生如何被不良分子用免費吃喝、借錢周轉一步步拖入車手陷阱。她問你願不願意上台分享同儕視角。',
    legalNote: '【法治提醒】依《少年事件處理法》與《刑法》，未成年人擔任詐騙車手或協助霸凌恐嚇，不僅會留下少年保護處分紀錄，父母亦須負民事連帶賠償責任。',
    choices: [
      {
        id: 'c_xu_speaker',
        label: '勇敢站上台協助宣導，用同儕語言拆穿「輕鬆賺快錢」的騙局',
        effects: {
          stats: { rep: 8, skill: 4, shadow: -5 },
          companions: { xu_manling: 16, teacher_chen: 8 },
          addSkills: ['eloquence'],
          setFlags: { anti_scam_youth: true },
        },
        next: 'n_hs_grad_prep',
      },
      {
        id: 'c_xu_poster',
        label: '在幕後協助設計防詐海報與資料蒐集',
        effects: {
          stats: { skill: 5, rep: 4 },
          companions: { xu_manling: 10 },
        },
        next: 'n_hs_grad_prep',
      },
    ],
  },
  {
    id: 'n_comp_wang_apprentice',
    age: 16,
    stageLabel: '老師傅的震撼教育',
    bg: 'alley',
    mood: 'calm',
    speaker: '王德華（水電裝修師傅）',
    portrait: 'wang_dehua',
    text: '實習工地裡，滿手老繭的王德華師傅一把拉住差點誤觸裸露電線的你，嚴肅喝道：「少年仔！工地不是在玩扮家家酒，絕緣手套沒戴好、線路偷工減料，害死的是自己跟住戶一家！」',
    choices: [
      {
        id: 'c_wang_humble',
        label: '虛心認錯，一步一步跟著王師傅學看配線圖與安全規範',
        effects: {
          stats: { skill: 8, rep: 6, hp: 3 },
          companions: { wang_dehua: 20 },
          addSkills: ['grit'],
          setFlags: { wang_disciple: true },
        },
        next: 'n_hs_work_injury',
      },
      {
        id: 'c_wang_steady',
        label: '把安全檢查表背熟，安分做好學徒份內的搬運與清潔',
        effects: {
          stats: { skill: 4, cash: 1500 },
          companions: { wang_dehua: 10 },
        },
        next: 'n_hs_work_injury',
      },
      {
        id: 'c_wang_impatient',
        label: '覺得老師傅太囉嗦，心想趕快做完下班就好',
        effects: {
          stats: { shadow: 6, rep: -4 },
          companions: { wang_dehua: -8 },
        },
        next: 'n_hs_work_injury',
      },
    ],
  },
  {
    id: 'n_comp_wang_toolbox',
    age: 17,
    stageLabel: '手藝人的尊嚴與底線',
    bg: 'alley',
    mood: 'warm',
    speaker: '王德華',
    portrait: 'wang_dehua',
    text: '處理完工地意外風波後，王德華送你一把刻著名字的檢電起子：「這行只要肯吃苦、守規矩、幫客戶把安全顧好，一輩子不怕沒飯吃。記住，千萬別去賺那種會讓自己睡不著覺的黑心錢。」',
    choices: [
      {
        id: 'c_wang_keep',
        label: '鄭重收下起子，立志不論未來做什麼行業都守住專業良心',
        effects: {
          stats: { rep: 6, skill: 5, shadow: -5 },
          companions: { wang_dehua: 15 },
        },
        next: 'n_comp_xu_outreach',
      },
      {
        id: 'c_wang_cert',
        label: '請王師傅指導考取乙丙級技術士證照的實作訣竅',
        effects: {
          stats: { skill: 8, cash: 1000 },
          companions: { wang_dehua: 12 },
        },
        next: 'n_comp_xu_outreach',
      },
    ],
  },

  // ==================== Ch3 青年：林宇軒、張凱翔、葉心如、陳思穎、高志偉 ====================
  {
    id: 'n_comp_lin_hackathon',
    age: 21,
    stageLabel: '凌晨三點的黑客松',
    bg: 'campus_night',
    mood: 'hopeful',
    speaker: '林宇軒（實驗室戰友）',
    portrait: 'lin_yuxuan',
    text: '跨校專題與黑客松前夕，系統突然崩潰。滿眼血絲的資訊系鬼才林宇軒把半杯黑咖啡推給你：「別慌，邏輯重寫還來得及。我們把開源架構改乾淨，別像別組拿假資料充數。」',
    choices: [
      {
        id: 'c_lin_grind',
        label: '陪林宇軒熬夜重寫核心模組，用扎實成果贏得評審青睞',
        effects: {
          stats: { skill: 10, hp: -6, rep: 6 },
          companions: { lin_yuxuan: 20 },
          addSkills: ['coding'],
          setFlags: { lin_partner: true },
        },
        next: 'n_credit_card_debt',
      },
      {
        id: 'c_lin_doc',
        label: '負責簡報與使用者訪談，跟林宇軒完美分工互補',
        effects: {
          stats: { skill: 6, rep: 4 },
          companions: { lin_yuxuan: 12 },
        },
        next: 'n_credit_card_debt',
      },
      {
        id: 'c_lin_fake',
        label: '提議先寫死假畫面矇混過關，被林宇軒嚴詞拒絕',
        effects: {
          stats: { shadow: 6, rep: -5 },
          companions: { lin_yuxuan: -10 },
        },
        next: 'n_credit_card_debt',
      },
    ],
  },
  {
    id: 'n_comp_zhang_lease',
    age: 22,
    stageLabel: '惡房東與求職陷阱',
    bg: 'office',
    mood: 'calm',
    speaker: '張凱翔（法扶律師）',
    portrait: 'zhang_kaixiang',
    text: '剛出社會租屋，房東竟亂扣押金還拿著不平等合約威脅；同時網路上又有「提供存摺月領三萬」的假兼職廣告。你在免費法律諮詢處遇見法扶律師張凱翔，他逐條幫你劃出合約違法處。',
    legalNote: '【法治提醒】依《洗錢防制法》第15條之2，無正當理由將金融帳戶、存摺或提款卡交付他人使用，除遭告誡凍結帳戶外，情節嚴重或累犯可處三年以下有期徒刑！',
    choices: [
      {
        id: 'c_zhang_learn',
        label: '認真記下存證信函寫法與防詐要點，依法討回押金並檢舉假徵才',
        effects: {
          stats: { cash: 12000, skill: 6, rep: 5 },
          companions: { zhang_kaixiang: 18 },
          addSkills: ['law_sense'],
          setFlags: { zhang_ally: true },
        },
        next: 'n_probation_review',
      },
      {
        id: 'c_zhang_settle',
        label: '請張律師協助調解，和平取回一半押金並順利解約',
        effects: {
          stats: { cash: 6000, rep: 2 },
          companions: { zhang_kaixiang: 10 },
        },
        next: 'n_probation_review',
      },
    ],
  },
  {
    id: 'n_comp_ye_whistle',
    age: 24,
    stageLabel: '暗巷裡的採訪錄音筆',
    bg: 'office',
    mood: 'tense',
    speaker: '葉心如（深度調查記者）',
    portrait: 'ye_xinru',
    text: '職場食安與工安疑雲爆發後，深度調查記者葉心如找上你：「我查了三個月，這家廠商不只改標，還長期剋扣外籍移工加班費。我會絕對保護消息來源，你願意幫我核對這份出貨單嗎？」',
    choices: [
      {
        id: 'c_ye_confirm',
        label: '秉持良心協助核對關鍵單據，讓真相透過報導攤在陽光下',
        effects: {
          stats: { rep: 10, shadow: -6, cash: -3000 },
          companions: { ye_xinru: 22 },
          setFlags: { whistleblower_ally: true },
        },
        next: 'n_work_harassment',
      },
      {
        id: 'c_ye_tip',
        label: '只提供公開可查的法規與檢驗方向，避免暴露自己身分',
        effects: {
          stats: { rep: 4, skill: 3 },
          companions: { ye_xinru: 10 },
        },
        next: 'n_work_harassment',
      },
      {
        id: 'c_ye_refuse',
        label: '怕影響考績與飯碗，冷漠拒絕並提醒主管小心記者',
        effects: {
          stats: { cash: 5000, shadow: 8, rep: -6 },
          companions: { ye_xinru: -15 },
        },
        next: 'n_work_harassment',
      },
    ],
  },
  {
    id: 'n_comp_chen_er',
    age: 25,
    stageLabel: '急診室的點滴與警鐘',
    bg: 'hospital',
    mood: 'tense',
    speaker: '陳思穎（急診護理師）',
    portrait: 'chen_siying',
    text: '連續加班兩週後，你在捷運站前眼前一黑被送進急診。值大夜班的急診護理師陳思穎熟練地幫你打上點滴，看著監視器數值輕嘆：「才二十五歲就心肌過勞，錢沒了可以再賺，命沒了誰替你活？」',
    choices: [
      {
        id: 'c_chen_change',
        label: '聽進陳思穎的勸告，開始規律作息、運動並定期健檢',
        effects: {
          stats: { hp: 14, rep: 3 },
          companions: { chen_siying: 20 },
          setFlags: { health_awakened: true },
        },
        next: 'n_career_promotion',
      },
      {
        id: 'c_chen_thanks',
        label: '出院後帶杯溫熱的無糖茶向陳思穎致謝，兩人互留聯絡方式',
        effects: {
          stats: { hp: 8, cash: -500 },
          companions: { chen_siying: 14 },
        },
        next: 'n_career_promotion',
      },
      {
        id: 'c_chen_ignore',
        label: '點滴一打完就拔針趕回公司加班，讓陳思穎搖頭嘆息',
        effects: {
          stats: { hp: -10, cash: 4000, shadow: 3 },
          companions: { chen_siying: -5 },
        },
        next: 'n_career_promotion',
      },
    ],
  },
  {
    id: 'n_comp_gao_pitch',
    age: 26,
    stageLabel: '咖啡廳裡的創業藍圖',
    bg: 'banquet',
    mood: 'hopeful',
    speaker: '高志偉（創業合夥人）',
    portrait: 'gao_zhiwei',
    text: '在商會與斜槓交流聚會中，行動力極強的高志偉攤開企劃書：「這波市場缺口千載難逢！我有通路跟業務，缺你這種懂專業又細心的合夥人。要不要一起出來闖一闖？」',
    choices: [
      {
        id: 'c_gao_contract',
        label: '答應合作，但堅持請律師白紙黑字寫清楚股權與財務透明條款',
        effects: {
          stats: { skill: 6, rep: 6, cash: -20000 },
          companions: { gao_zhiwei: 16, zhang_kaixiang: 8 },
          setFlags: { gao_cofounder: true },
        },
        next: 'n_friend_wedding',
      },
      {
        id: 'c_gao_advisor',
        label: '先以兼職顧問方式小額參與，觀察高志偉的經營風格與誠信',
        effects: {
          stats: { cash: 15000, skill: 4 },
          companions: { gao_zhiwei: 10 },
        },
        next: 'n_friend_wedding',
      },
      {
        id: 'c_gao_aggressive',
        label: '為了快速搶市同意用誇大不實的行銷話術衝業績',
        effects: {
          stats: { cash: 35000, shadow: 10, rep: -8 },
          companions: { gao_zhiwei: 12 },
        },
        next: 'n_friend_wedding',
      },
    ],
  },
  {
    id: 'n_comp_lin_patent',
    age: 27,
    stageLabel: '技術專利與商場暗箭',
    bg: 'office',
    mood: 'tense',
    speaker: '林宇軒',
    portrait: 'lin_yuxuan',
    text: '林宇軒帶著團隊辛苦研發的演算法剛上線，卻遭某大財團惡意抄襲並反咬侵權。他焦急地找你商量：「對方資本雄厚，想逼我們低價賣斷。你覺得我們該硬碰硬還是妥協？」',
    choices: [
      {
        id: 'c_lin_fight_law',
        label: '幫忙引薦法扶律師張凱翔整理原始程式碼證據，依法捍衛原創',
        effects: {
          stats: { rep: 10, skill: 6, cash: 25000 },
          companions: { lin_yuxuan: 20, zhang_kaixiang: 10 },
          setFlags: { patent_victory: true },
        },
        next: 'n_mentor_reunion_youth',
      },
      {
        id: 'c_lin_opensource',
        label: '建議直接公開開源核心標準，讓財團無法壟斷並贏得業界口碑',
        effects: {
          stats: { rep: 8, skill: 8 },
          companions: { lin_yuxuan: 15 },
        },
        next: 'n_mentor_reunion_youth',
      },
    ],
  },
  {
    id: 'n_comp_xu_rehab',
    age: 23,
    stageLabel: '中途之家的第二雙手',
    bg: 'alley',
    mood: 'warm',
    speaker: '許曼玲',
    portrait: 'xu_manling',
    text: '剛離開更生安置處，前科讓許多面試石沉大海。社工師許曼玲沒有放棄你，帶著你拜訪老派水電師傅王德華：「王師傅，這孩子肯改過，請給他一個靠雙手吃飯的機會。」王德華點點頭：「來吧，我不看過去，只看你現在肯不肯流汗。」',
    choices: [
      {
        id: 'c_xu_wang_accept',
        label: '咬牙跟著王師傅從基礎學起，用汗水洗刷過去的陰影',
        effects: {
          stats: { skill: 10, rep: 12, shadow: -12, cash: 18000 },
          companions: { xu_manling: 20, wang_dehua: 20 },
          setFlags: { redeemed: true },
        },
        next: 'n_excon_temptation2',
      },
      {
        id: 'c_xu_wang_part',
        label: '先半工半讀補完學歷，同時感謝許曼玲與王師傅的拉拔',
        effects: {
          stats: { skill: 8, rep: 8, shadow: -8, cash: 10000 },
          companions: { xu_manling: 14, wang_dehua: 12 },
        },
        next: 'n_excon_temptation2',
      },
    ],
  },

  // ==================== Ch4 中年：高志偉、張凱翔、李佳穎、葉心如 ====================
  {
    id: 'n_comp_gao_audit',
    age: 35,
    stageLabel: '財報上的魔鬼交易',
    bg: 'office',
    mood: 'tense',
    speaker: '高志偉',
    portrait: 'gao_zhiwei',
    text: '景氣反轉，高志偉的公司資金鏈吃緊。深夜他紅著眼眶找你：「銀行下週要抽銀根，只要把這批虛假發票做進財報，就能多貸五千萬撐過這關……我們認識這麼久，你幫我簽個名好不好？」',
    legalNote: '【法治提醒】依《商業會計法》第71條與《刑法》偽造文書、詐欺取財罪，明知不實而填製會計憑證或虛開發票詐貸，最重可處五年以下有期徒刑，絕非「幫忙周轉」就能免責。',
    choices: [
      {
        id: 'c_gao_refuse_help',
        label: '堅決拒絕做假帳，改陪高志偉找銀行誠實協商債務重整與縮編',
        effects: {
          stats: { rep: 10, shadow: -6 },
          companions: { gao_zhiwei: 12, zhang_kaixiang: 8 },
          setFlags: { clean_business: true },
        },
        next: 'n_neighbor_dispute',
      },
      {
        id: 'c_gao_exit',
        label: '依法要求查帳並退股切割，避免自己與家人背上連帶刑責',
        effects: {
          stats: { cash: -15000, rep: 4 },
          companions: { gao_zhiwei: -6 },
        },
        next: 'n_neighbor_dispute',
      },
      {
        id: 'c_gao_sign_fake',
        label: '顧念交情簽下不實文件，事後遭檢調約談背負巨額罰金與信用破產',
        effects: {
          stats: { cash: -180000, rep: -18, shadow: 15 },
          companions: { gao_zhiwei: -15, li_jiaying: -10 },
        },
        next: 'n_neighbor_dispute',
      },
    ],
  },
  {
    id: 'n_comp_zhang_scam_shield',
    age: 43,
    stageLabel: '假投資群組的黃金救援',
    bg: 'court',
    mood: 'tense',
    speaker: '張凱翔＆李佳穎檢察官',
    portrait: 'zhang_kaixiang',
    text: '家中長輩誤信「名師飆股保證獲利」群組，差點把退休老本三百萬匯進人頭帳戶。你第一時間聯繫張凱翔律師與正偵辦同案的李佳穎檢察官，雙方聯手啟動銀行圈存與警方誘捕。',
    legalNote: '【防詐警示】凡標榜「穩賺不賠、內線飆股、代操抽成」且要求匯入個人帳戶或面交現金者，百分之百是詐騙！請立即撥打 165 反詐騙專線查證。',
    choices: [
      {
        id: 'c_scam_cooperate',
        label: '配合檢警保留完整對話紀錄與匯款資訊，成功保住老本並瓦解詐團水房',
        effects: {
          stats: { rep: 12, skill: 5, shadow: -5 },
          companions: { zhang_kaixiang: 16, li_jiaying: 18 },
          setFlags: { anti_scam_hero: true },
        },
        next: 'n_sibling_estate',
      },
      {
        id: 'c_scam_block',
        label: '及時衝到銀行攔阻匯款，並替長輩手機裝好防詐過濾與提醒',
        effects: {
          stats: { rep: 6, hp: -3 },
          companions: { zhang_kaixiang: 10, li_jiaying: 8 },
        },
        next: 'n_sibling_estate',
      },
    ],
  },
  {
    id: 'n_comp_ye_expose',
    age: 46,
    stageLabel: '守護校園的最後防線',
    bg: 'campus_night',
    mood: 'tense',
    speaker: '葉心如',
    portrait: 'ye_xinru',
    text: '已成為資深調查記者的葉心如傳來警訊：有人把新興毒品偽裝成「電子煙彈與彩虹糖果」在校園周邊流竄。她與許曼玲社工師正籌備社區家長與學校的聯防行動，邀請你加入。',
    legalNote: '【法治提醒】依托咪酯（俗稱喪屍煙彈）及偽裝毒咖啡包均屬《毒品危害防制條例》重罪管制，切勿因好奇或同儕慫恿嘗試任何來路不明的電子煙與飲品。',
    choices: [
      {
        id: 'c_ye_guard',
        label: '投入社區家長巡守與校園防毒講座，與葉心如、許曼玲並肩保護下一代',
        effects: {
          stats: { rep: 12, shadow: -6 },
          companions: { ye_xinru: 16, xu_manling: 14 },
          setFlags: { campus_guardian: true },
        },
        next: 'n_midlife_hobby',
      },
      {
        id: 'c_ye_donate',
        label: '捐款支持反毒教材印製，並與家中孩子深度對談建立正確觀念',
        effects: {
          stats: { cash: -10000, rep: 7 },
          companions: { ye_xinru: 10, xu_manling: 8 },
        },
        next: 'n_midlife_hobby',
      },
    ],
  },

  // ==================== 從政專屬路線：何俊豪、李佳穎 ====================
  {
    id: 'n_comp_he_alliance',
    age: 34,
    stageLabel: '跨派系的陽光連線',
    bg: 'parliament',
    mood: 'hopeful',
    speaker: '何俊豪（政壇改革盟友）',
    portrait: 'he_junhao',
    text: '進入政壇後，地方樁腳暗示你「別管太多預算細節」。同梯參選的青壯派夥伴何俊豪找你喝黑咖啡：「我們組個『議會公開透明連線』，把每筆工程招標攤在網路上，你敢不敢一起賭上政治前途？」',
    choices: [
      {
        id: 'c_he_join',
        label: '與何俊豪並肩成立陽光連線，公開審查每一筆公帑預算',
        effects: {
          stats: { rep: 14, shadow: -6 },
          companions: { he_junhao: 22 },
          setFlags: { sunshine_alliance: true },
        },
        next: 'n_pol_family_balance',
      },
      {
        id: 'c_he_cautious',
        label: '私下提供預算問題資料支持何俊豪，自己保持彈性的協調空間',
        effects: {
          stats: { rep: 6, skill: 5 },
          companions: { he_junhao: 10 },
        },
        next: 'n_pol_family_balance',
      },
      {
        id: 'c_he_faction',
        label: '拒絕改革提案，選擇向地方既得利益派系靠攏換取資源',
        effects: {
          stats: { cash: 100000, shadow: 14, rep: -10 },
          companions: { he_junhao: -18 },
        },
        next: 'n_pol_family_balance',
      },
    ],
  },
  {
    id: 'n_comp_li_prosecutor',
    age: 44,
    stageLabel: '檢察官的深夜密訪',
    bg: 'court',
    mood: 'tense',
    speaker: '李佳穎（清廉檢察官）',
    portrait: 'li_jiaying',
    text: '派系晚宴的隔天，剛正不阿的李佳穎檢察官約你在地檢署外見面：「我們已掌握營造商行賄政壇大老的完整金流。你在委員會經手過這份標案，現在是你決定站在法治這邊，還是成為共犯的關鍵時刻。」',
    legalNote: '【法治提醒】依《貪污治罪條例》，公務員或民意代表藉勢勒索、收受工程回扣，最重可處無期徒刑或十年以上有期徒刑，並沒收全部不法所得。',
    choices: [
      {
        id: 'c_li_testify',
        label: '交出全部異常會議紀錄與關說簡訊，全力配合檢方肅貪到底',
        effects: {
          stats: { rep: 18, shadow: -12 },
          companions: { li_jiaying: 25, he_junhao: 12 },
          setFlags: { anti_graft_hero: true },
        },
        next: 'n_pol_power_test',
      },
      {
        id: 'c_li_neutral',
        label: '依法據實陳述自己經手部分，不包庇也不主動出頭',
        effects: {
          stats: { rep: 6 },
          companions: { li_jiaying: 10 },
        },
        next: 'n_pol_power_test',
      },
      {
        id: 'c_li_coverup',
        label: '暗中通風報信企圖串證，遭檢方監聽查獲重創政治生命',
        effects: {
          stats: { rep: -25, shadow: 18, cash: -120000 },
          companions: { li_jiaying: -25, he_junhao: -15 },
        },
        next: 'n_pol_power_test',
      },
    ],
  },
  {
    id: 'n_comp_he_reform_bill',
    age: 52,
    stageLabel: '吹哨者保護法的三讀之夜',
    bg: 'parliament',
    mood: 'hopeful',
    speaker: '何俊豪＆葉心如',
    portrait: 'he_junhao',
    text: '歷經多年角力，你與何俊豪起草、葉心如媒體追蹤、張凱翔協助修法的《公益揭弊者保護法》終於排入三讀。議場內外壓力山大，財團遊說不斷。',
    choices: [
      {
        id: 'c_bill_pass',
        label: '頂住所有財團壓力堅持到底，讓法案原汁原味三讀通過',
        effects: {
          stats: { rep: 16, skill: 6, shadow: -8 },
          companions: { he_junhao: 18, ye_xinru: 16, zhang_kaixiang: 12 },
          setFlags: { reform_legislator: true },
        },
        next: 'n_pol_minister_or_mayor',
      },
      {
        id: 'c_bill_compromise',
        label: '採納折衷條文先求過關，再於未來逐年推動修法補強',
        effects: {
          stats: { rep: 8, skill: 5 },
          companions: { he_junhao: 10, ye_xinru: 6 },
        },
        next: 'n_pol_minister_or_mayor',
      },
    ],
  },

  // ==================== 暗影路線：李佳穎、許曼玲最後拉拔 ====================
  {
    id: 'n_comp_li_ultimatum',
    age: 41,
    stageLabel: '法網收網前的最後機會',
    bg: 'court',
    mood: 'dark',
    speaker: '李佳穎檢察官＆許曼玲',
    portrait: 'li_jiaying',
    text: '警方專案小組已鎖定堂口金流。李佳穎檢察官與一路關心你的社工許曼玲遞來最後一次選擇：「組織犯罪的刑期非常重。如果你願意此刻自首、供出上游犯罪結構，我們可以依法為你聲請減刑與證人保護。」',
    legalNote: '【法治提醒】依《組織犯罪防制條例》第8條，犯組織犯罪於偵查及歷次審判中均自白，並供出上游主謀協助破案者，得依法減輕或免除其刑。迷途知返永遠不嫌晚。',
    choices: [
      {
        id: 'c_uw_surrender_law',
        label: '放下假義氣，依法自首並配合檢方瓦解不法集團，承擔應負責任換取新生',
        effects: {
          stats: { rep: 18, shadow: -25 },
          companions: { li_jiaying: 22, xu_manling: 20, brother_hao: -30 },
          setFlags: { redeemed: true, uw_washed_clean: true },
        },
        next: 'n_uw_police_sweep',
      },
      {
        id: 'c_uw_stubborn',
        label: '執迷不悟拒絕配合，最終在全面掃黑行動中難逃法網重判',
        effects: {
          stats: { shadow: 15, rep: -15, hp: -10 },
          companions: { li_jiaying: -15, xu_manling: -10 },
        },
        next: 'n_uw_police_sweep',
      },
    ],
  },

  // ==================== Ch5 晚年：阿梅姨精神傳承、陳思穎、王德華 ====================
  {
    id: 'n_comp_mei_cohousing',
    age: 65,
    stageLabel: '阿梅姨的社區共居食堂',
    bg: 'alley',
    mood: 'warm',
    speaker: '王德華＆許曼玲',
    portrait: 'grandma_mei',
    text: '巷口當年那間老雜貨店要改建成「銀髮共居與兒少課後食堂」，延續阿梅姨生前照顧鄰里的心願。白髮蒼蒼的王德華師傅捲起袖子義務修水電，許曼玲負責招募志工，他們笑著邀你一起掛上招牌。',
    choices: [
      {
        id: 'c_mei_legacy_lead',
        label: '出錢出力共同經營食堂，讓當年的那碗熱湯繼續溫暖下一代孩子',
        effects: {
          stats: { rep: 15, hp: 6, cash: -30000 },
          companions: { grandma_mei: 20, wang_dehua: 15, xu_manling: 15 },
          setFlags: { mei_legacy_keeper: true },
        },
        next: 'n_chronic_meds',
      },
      {
        id: 'c_mei_legacy_cook',
        label: '每週固定兩天來當志工煮湯、陪社區孩子寫功課，重溫童年暖意',
        effects: {
          stats: { rep: 10, hp: 8 },
          companions: { grandma_mei: 15, wang_dehua: 10, xu_manling: 10 },
        },
        next: 'n_chronic_meds',
      },
    ],
  },
  {
    id: 'n_comp_chen_palliative',
    age: 71,
    stageLabel: '病床邊的老友重逢',
    bg: 'hospital',
    mood: 'warm',
    speaker: '陳思穎（資深護理長）',
    portrait: 'chen_siying',
    text: '例行回診時，已是資深護理長的陳思穎陪你坐在醫院中庭曬太陽。林宇軒、張凱翔、葉心如與老同學們也輪流傳來問候。陳思穎微笑著說：「你看，人生走這一遭，最珍貴的不是存摺數字，而是這群陪你走過十字路口的夥伴。」',
    choices: [
      {
        id: 'c_chen_gathering',
        label: '發起一場「人生老友感謝茶會」，好好向每一位曾拉過你一把的夥伴道謝',
        effects: {
          stats: { rep: 10, hp: 8 },
          companions: { chen_siying: 18, lin_yuxuan: 10, zhang_kaixiang: 10, ye_xinru: 10 },
          setFlags: { grateful_elder: true },
        },
        next: 'n_final_peace_walk',
      },
      {
        id: 'c_chen_peace',
        label: '與陳思穎簽署預立醫療決定，平靜感恩地迎接人生的黃昏',
        effects: {
          stats: { hp: 6, rep: 6 },
          companions: { chen_siying: 15 },
        },
        next: 'n_final_peace_walk',
      },
    ],
  },
];
