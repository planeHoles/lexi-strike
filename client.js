// ───── 00-head.js ─────
window.__ModuleLoader__.load({
  id: '@local/lexi-strike',
  factory(require) {
    'use strict';
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useLayoutEffect, useRef, useState, useMemo, useCallback, useSyncExternalStore } = React;
    const PKG = '@local/lexi-strike';
    const KIND = 'lexi-strike';
    const NS = 'lexiStrike';

// ───── 10-i18n.js ─────
    // ───── Copy ─────
    const DICT = {
      zh: {
        tabTitle: '词击',
        guideTitle: '词击 Lexi Strike',
        guideDesc: '雅思 / 托业词汇射击',
        kicker: 'IELTS · TOEIC · 词汇射击',
        tagline: '读中文 · 锁英文 · 一击命中',
        deckIelts: '雅思', deckIeltsSub: 'IELTS 学术',
        deckToeic: '托业', deckToeicSub: 'TOEIC 商务',
        deckMix: '混合', deckMixSub: '全部题库',
        typeWord: '单词', typePhrase: '短语', typeSentence: '句子',
        start: '开始出击', startSub: 'ENTER',
        best: '最高分', mastered: '已掌握', mistakes: '错题本',
        sfx: '音效', voice: '朗读', music: '音乐', on: '开', off: '关',
        howto0: '移动瞄准', howto1: '点击射击', howto2: '打字锁定', howto3: '冰冻', howto4: '扫描', howto5: '暂停',
        coach: '点击匹配的英文，或直接用键盘输入',
        score: '得分', combo: '连击', wave: '波次', shield: '护盾',
        target: '锁定目标', lockTyping: '输入中', lockHit: '已命中', lockWrong: '误击',
        freeze: '冰冻', scan: '扫描', ready: '就绪',
        paused: '已暂停', resume: '继续战斗', restart: '重新开始', quit: '返回标题',
        pausedHint0: '点击「继续战斗」或按 ', pausedHint1: ' / ', pausedHint2: ' 返回战场',
        tooShort: '窗口太矮：拉高窗口或展开侧栏后再试。',
        over: '防线失守', cleared: '错词全部攻克',
        rank: '评级', accuracy: '准确率', maxCombo: '最高连击', reached: '到达波次', hits: '命中',
        missedTitle: '本局错词', noneMissed: '零失误，漂亮。',
        perfect: '完美', good: '命中', wrong: '误击', breach: '漏网', answer: '正解',
        typedBonus: '拼写 ×1.4',
        again: '再来一局', drill: '专练错词', back: '返回',
        notebookTitle: '错题本', notebookEmpty: '还没有错词。打得不错！',
        notebookHint: '答对两次自动移出错题本。', clear: '清空',
        waveBanner: '第 {n} 波', comboToast: '连击 ×{n}', shieldUp: '护盾 +1',
        frozen: '已冰冻', scanned: '干扰项已排除',
        newBest: '新纪录', total: '词条', drillTag: '错词特训',
      },
      en: {
        tabTitle: 'Lexi Strike',
        guideTitle: 'Lexi Strike',
        guideDesc: 'IELTS / TOEIC vocabulary shooter',
        kicker: 'IELTS · TOEIC · VOCABULARY SHOOTER',
        tagline: 'Read the meaning. Lock the word. Strike.',
        deckIelts: 'IELTS', deckIeltsSub: 'Academic',
        deckToeic: 'TOEIC', deckToeicSub: 'Business',
        deckMix: 'MIX', deckMixSub: 'Everything',
        typeWord: 'Words', typePhrase: 'Phrases', typeSentence: 'Sentences',
        start: 'LAUNCH', startSub: 'ENTER',
        best: 'BEST', mastered: 'MASTERED', mistakes: 'MISTAKES',
        sfx: 'SFX', voice: 'Voice', music: 'Music', on: 'On', off: 'Off',
        howto0: 'Aim', howto1: 'Click to fire', howto2: 'Type to lock', howto3: 'Freeze', howto4: 'Scan', howto5: 'Pause',
        coach: 'Click the matching English, or type it',
        score: 'SCORE', combo: 'COMBO', wave: 'WAVE', shield: 'SHIELD',
        target: 'TARGET', lockTyping: 'TYPING', lockHit: 'HIT', lockWrong: 'MISS',
        freeze: 'FREEZE', scan: 'SCAN', ready: 'READY',
        paused: 'PAUSED', resume: 'RESUME', restart: 'RESTART', quit: 'QUIT TO TITLE',
        pausedHint0: 'Pick RESUME, or press ', pausedHint1: ' / ', pausedHint2: ' to return',
        tooShort: 'The pane is too short: make it taller to play.',
        over: 'DEFENSE BREACHED', cleared: 'ALL MISTAKES CLEARED',
        rank: 'RANK', accuracy: 'ACCURACY', maxCombo: 'MAX COMBO', reached: 'WAVE', hits: 'HITS',
        missedTitle: 'MISSED THIS RUN', noneMissed: 'Flawless run.',
        perfect: 'PERFECT', good: 'HIT', wrong: 'MISS', breach: 'BREACH', answer: 'ANSWER',
        typedBonus: 'TYPE ×1.4',
        again: 'PLAY AGAIN', drill: 'DRILL MISTAKES', back: 'BACK',
        notebookTitle: 'MISTAKE NOTEBOOK', notebookEmpty: 'No mistakes yet. Nice shooting!',
        notebookHint: 'Two correct answers remove an item.', clear: 'CLEAR',
        waveBanner: 'WAVE {n}', comboToast: 'COMBO ×{n}', shieldUp: 'SHIELD +1',
        frozen: 'FROZEN', scanned: 'DISTRACTORS REMOVED',
        newBest: 'NEW BEST', total: 'ITEMS', drillTag: 'MISTAKE DRILL',
      },
    };
    const fallbackLang = (typeof navigator !== 'undefined' && /^zh/i.test(navigator.language || '')) ? 'zh' : 'en';
    const fill = (s, p) => (p ? s.replace(/\{(\w+)\}/g, (m, k) => (k in p ? String(p[k]) : m)) : s);
    let tr = (key, params) => fill(DICT[fallbackLang][key] ?? DICT.en[key] ?? key, params);
    let localeStore = null;

// ───── 20-data.js ─────
    // ───── Content: a hand-curated IELTS / TOEIC corpus (original glosses, British IPA) ─────
    // Words: [english, ipa, part of speech, Chinese gloss]
    const IELTS_WORDS = [
      ['abundant', 'əˈbʌndənt', 'adj.', '丰富的，充裕的'],
      ['accelerate', 'əkˈseləreɪt', 'v.', '加速，促进'],
      ['accommodate', 'əˈkɒmədeɪt', 'v.', '容纳；提供住宿'],
      ['accumulate', 'əˈkjuːmjəleɪt', 'v.', '积累，积聚'],
      ['adequate', 'ˈædɪkwət', 'adj.', '充足的，适当的'],
      ['adjacent', 'əˈdʒeɪsnt', 'adj.', '邻近的，毗连的'],
      ['advocate', 'ˈædvəkeɪt', 'v.', '提倡，主张'],
      ['allocate', 'ˈæləkeɪt', 'v.', '分配，拨出'],
      ['alternative', 'ɔːlˈtɜːnətɪv', 'n.', '替代方案'],
      ['ambiguous', 'æmˈbɪɡjuəs', 'adj.', '模棱两可的'],
      ['amplify', 'ˈæmplɪfaɪ', 'v.', '放大，增强'],
      ['anticipate', 'ænˈtɪsɪpeɪt', 'v.', '预期，预料'],
      ['arbitrary', 'ˈɑːbɪtrəri', 'adj.', '任意的，武断的'],
      ['attribute', 'əˈtrɪbjuːt', 'v.', '把…归因于'],
      ['augment', 'ɔːɡˈment', 'v.', '增加，扩大'],
      ['coherent', 'kəʊˈhɪərənt', 'adj.', '连贯的，条理清楚的'],
      ['coincide', 'ˌkəʊɪnˈsaɪd', 'v.', '同时发生；相符'],
      ['compelling', 'kəmˈpelɪŋ', 'adj.', '令人信服的'],
      ['compensate', 'ˈkɒmpenseɪt', 'v.', '补偿，弥补'],
      ['comprehensive', 'ˌkɒmprɪˈhensɪv', 'adj.', '全面的，综合的'],
      ['concede', 'kənˈsiːd', 'v.', '承认；让步'],
      ['consensus', 'kənˈsensəs', 'n.', '共识，一致意见'],
      ['constrain', 'kənˈstreɪn', 'v.', '限制，约束'],
      ['contaminate', 'kənˈtæmɪneɪt', 'v.', '污染，弄脏'],
      ['contemporary', 'kənˈtempərəri', 'adj.', '当代的'],
      ['contradict', 'ˌkɒntrəˈdɪkt', 'v.', '反驳；与…矛盾'],
      ['controversial', 'ˌkɒntrəˈvɜːʃl', 'adj.', '有争议的'],
      ['crucial', 'ˈkruːʃl', 'adj.', '至关重要的'],
      ['cultivate', 'ˈkʌltɪveɪt', 'v.', '培养；耕作'],
      ['decline', 'dɪˈklaɪn', 'v.', '下降；婉拒'],
      ['deteriorate', 'dɪˈtɪəriəreɪt', 'v.', '恶化，变坏'],
      ['diminish', 'dɪˈmɪnɪʃ', 'v.', '减少，削弱'],
      ['discrepancy', 'dɪˈskrepənsi', 'n.', '差异，不一致'],
      ['disperse', 'dɪˈspɜːs', 'v.', '分散，驱散'],
      ['diverse', 'daɪˈvɜːs', 'adj.', '多样的，不同的'],
      ['dominate', 'ˈdɒmɪneɪt', 'v.', '支配，占主导'],
      ['drastic', 'ˈdræstɪk', 'adj.', '剧烈的，激进的'],
      ['elaborate', 'ɪˈlæbərət', 'adj.', '详尽的，精心的'],
      ['eliminate', 'ɪˈlɪmɪneɪt', 'v.', '消除，淘汰'],
      ['emerge', 'ɪˈmɜːdʒ', 'v.', '出现，浮现'],
      ['empirical', 'ɪmˈpɪrɪkl', 'adj.', '实证的，经验主义的'],
      ['exacerbate', 'ɪɡˈzæsəbeɪt', 'v.', '加剧，使恶化'],
      ['exceed', 'ɪkˈsiːd', 'v.', '超过，超越'],
      ['exclusive', 'ɪkˈskluːsɪv', 'adj.', '独有的，排他的'],
      ['expedite', 'ˈekspədaɪt', 'v.', '加快，促进'],
      ['explicit', 'ɪkˈsplɪsɪt', 'adj.', '明确的，直率的'],
      ['exploit', 'ɪkˈsplɔɪt', 'v.', '利用；开发'],
      ['fluctuate', 'ˈflʌktʃueɪt', 'v.', '波动，起伏'],
      ['formidable', 'ˈfɔːmɪdəbl', 'adj.', '强大的；令人生畏的'],
      ['fragile', 'ˈfrædʒaɪl', 'adj.', '脆弱的，易碎的'],
      ['hypothesis', 'haɪˈpɒθəsɪs', 'n.', '假说，假设'],
      ['imperative', 'ɪmˈperətɪv', 'adj.', '必要的，势在必行的'],
      ['implement', 'ˈɪmplɪment', 'v.', '实施，执行'],
      ['implication', 'ˌɪmplɪˈkeɪʃn', 'n.', '影响；言外之意'],
      ['incentive', 'ɪnˈsentɪv', 'n.', '激励，刺激因素'],
      ['indispensable', 'ˌɪndɪˈspensəbl', 'adj.', '不可或缺的'],
      ['inevitable', 'ɪnˈevɪtəbl', 'adj.', '不可避免的'],
      ['inherent', 'ɪnˈhɪərənt', 'adj.', '固有的，内在的'],
      ['inhibit', 'ɪnˈhɪbɪt', 'v.', '抑制，阻止'],
      ['innovative', 'ˈɪnəveɪtɪv', 'adj.', '创新的'],
      ['intricate', 'ˈɪntrɪkət', 'adj.', '错综复杂的'],
      ['lucrative', 'ˈluːkrətɪv', 'adj.', '有利可图的'],
      ['mandatory', 'ˈmændətəri', 'adj.', '强制的，义务的'],
      ['negligible', 'ˈneɡlɪdʒəbl', 'adj.', '微不足道的'],
      ['obsolete', 'ˈɒbsəliːt', 'adj.', '过时的，淘汰的'],
      ['perpetuate', 'pəˈpetʃueɪt', 'v.', '使持续，使永久'],
      ['plausible', 'ˈplɔːzəbl', 'adj.', '貌似合理的'],
      ['predominant', 'prɪˈdɒmɪnənt', 'adj.', '主要的，占主导的'],
      ['preliminary', 'prɪˈlɪmɪnəri', 'adj.', '初步的'],
      ['prevail', 'prɪˈveɪl', 'v.', '盛行；获胜'],
      ['profound', 'prəˈfaʊnd', 'adj.', '深远的，深刻的'],
      ['prohibit', 'prəˈhɪbɪt', 'v.', '禁止，阻止'],
      ['prominent', 'ˈprɒmɪnənt', 'adj.', '显著的，杰出的'],
      ['reluctant', 'rɪˈlʌktənt', 'adj.', '不情愿的'],
      ['resilient', 'rɪˈzɪliənt', 'adj.', '有韧性的，能恢复的'],
      ['scarce', 'skeəs', 'adj.', '稀缺的，不足的'],
      ['scrutinize', 'ˈskruːtənaɪz', 'v.', '仔细审查'],
      ['simultaneous', 'ˌsɪmlˈteɪniəs', 'adj.', '同时发生的'],
      ['subsequent', 'ˈsʌbsɪkwənt', 'adj.', '随后的，后来的'],
      ['substantial', 'səbˈstænʃl', 'adj.', '大量的，实质性的'],
      ['sustainable', 'səˈsteɪnəbl', 'adj.', '可持续的'],
      ['threshold', 'ˈθreʃhəʊld', 'n.', '门槛；临界点'],
      ['transition', 'trænˈzɪʃn', 'n.', '过渡，转变'],
      ['unprecedented', 'ʌnˈpresɪdentɪd', 'adj.', '史无前例的'],
      ['viable', 'ˈvaɪəbl', 'adj.', '可行的'],
      ['vulnerable', 'ˈvʌlnərəbl', 'adj.', '脆弱的，易受伤害的'],
      ['widespread', 'ˈwaɪdspred', 'adj.', '广泛的，普遍的'],
    ];
    const IELTS_PHRASES = [
      ['in terms of', '就…而言'],
      ['as a result of', '由于，作为…的结果'],
      ['on the other hand', '另一方面'],
      ['in contrast to', '与…形成对比'],
      ['a wide range of', '广泛的…'],
      ['play a crucial role', '起关键作用'],
      ['take into account', '考虑到'],
      ['in the long run', '从长远来看'],
      ['give rise to', '引起，导致'],
      ['be attributed to', '归因于'],
      ['in spite of', '尽管'],
      ['with regard to', '关于'],
      ['at the expense of', '以…为代价'],
      ['bring about', '带来，导致'],
      ['in the absence of', '在缺乏…的情况下'],
      ['a growing concern', '日益受到关注的问题'],
      ['have an impact on', '对…有影响'],
      ['stem from', '源于'],
      ['in light of', '鉴于，考虑到'],
      ['to some extent', '在某种程度上'],
      ['on average', '平均来看'],
      ['be likely to', '有可能'],
    ];
    const IELTS_SENTENCES = [
      ['The chart shows a steady increase in sales.', '图表显示销售额稳步增长。'],
      ['There is a significant difference between the two groups.', '两组之间存在显著差异。'],
      ['It is widely believed that exercise improves health.', '人们普遍认为运动有益健康。'],
      ['The government should invest more in public transport.', '政府应加大对公共交通的投入。'],
      ['This essay will discuss both views before reaching a conclusion.', '本文将先讨论双方观点，再得出结论。'],
      ['The number of users rose sharply in 2020.', '用户数量在 2020 年急剧上升。'],
      ['High unemployment remains a serious problem.', '高失业率仍是一个严重问题。'],
      ['Technology has changed the way we communicate.', '科技改变了我们的沟通方式。'],
      ['The results support the original hypothesis.', '结果支持最初的假设。'],
      ['Many people choose to live in big cities.', '许多人选择住在大城市。'],
    ];
    const TOEIC_WORDS = [
      ['agenda', 'əˈdʒendə', 'n.', '议程'],
      ['appointment', 'əˈpɔɪntmənt', 'n.', '预约，约会'],
      ['approval', 'əˈpruːvl', 'n.', '批准，认可'],
      ['attendee', 'ˌætenˈdiː', 'n.', '出席者'],
      ['budget', 'ˈbʌdʒɪt', 'n.', '预算'],
      ['candidate', 'ˈkændɪdət', 'n.', '候选人，应聘者'],
      ['colleague', 'ˈkɒliːɡ', 'n.', '同事'],
      ['committee', 'kəˈmɪti', 'n.', '委员会'],
      ['compensation', 'ˌkɒmpenˈseɪʃn', 'n.', '薪酬；赔偿'],
      ['competitor', 'kəmˈpetɪtə', 'n.', '竞争对手'],
      ['contract', 'ˈkɒntrækt', 'n.', '合同'],
      ['deadline', 'ˈdedlaɪn', 'n.', '截止日期'],
      ['delegate', 'ˈdelɪɡət', 'n.', '代表'],
      ['delivery', 'dɪˈlɪvəri', 'n.', '交付，送货'],
      ['department', 'dɪˈpɑːtmənt', 'n.', '部门'],
      ['discount', 'ˈdɪskaʊnt', 'n.', '折扣'],
      ['distribution', 'ˌdɪstrɪˈbjuːʃn', 'n.', '分销，分配'],
      ['employee', 'ɪmˈplɔɪiː', 'n.', '雇员'],
      ['employer', 'ɪmˈplɔɪə', 'n.', '雇主'],
      ['expense', 'ɪkˈspens', 'n.', '费用，开支'],
      ['extension', 'ɪkˈstenʃn', 'n.', '延期；分机'],
      ['facility', 'fəˈsɪləti', 'n.', '设施'],
      ['feedback', 'ˈfiːdbæk', 'n.', '反馈'],
      ['forecast', 'ˈfɔːkɑːst', 'n.', '预测，预报'],
      ['headquarters', 'ˌhedˈkwɔːtəz', 'n.', '总部'],
      ['inventory', 'ˈɪnvəntri', 'n.', '库存'],
      ['invoice', 'ˈɪnvɔɪs', 'n.', '发票'],
      ['itinerary', 'aɪˈtɪnərəri', 'n.', '行程表'],
      ['lease', 'liːs', 'n.', '租约'],
      ['maintenance', 'ˈmeɪntənəns', 'n.', '维护，保养'],
      ['manufacturer', 'ˌmænjuˈfæktʃərə', 'n.', '制造商'],
      ['merger', 'ˈmɜːdʒə', 'n.', '合并'],
      ['negotiation', 'nɪˌɡəʊʃiˈeɪʃn', 'n.', '谈判'],
      ['obligation', 'ˌɒblɪˈɡeɪʃn', 'n.', '义务，职责'],
      ['overtime', 'ˈəʊvətaɪm', 'n.', '加班'],
      ['payment', 'ˈpeɪmənt', 'n.', '付款'],
      ['penalty', 'ˈpenəlti', 'n.', '罚款，处罚'],
      ['personnel', 'ˌpɜːsəˈnel', 'n.', '人员；人事部'],
      ['priority', 'praɪˈɒrəti', 'n.', '优先事项'],
      ['procedure', 'prəˈsiːdʒə', 'n.', '程序，手续'],
      ['productivity', 'ˌprɒdʌkˈtɪvəti', 'n.', '生产率'],
      ['promotion', 'prəˈməʊʃn', 'n.', '晋升；促销'],
      ['purchase', 'ˈpɜːtʃəs', 'v.', '购买'],
      ['qualification', 'ˌkwɒlɪfɪˈkeɪʃn', 'n.', '资格，资历'],
      ['quotation', 'kwəʊˈteɪʃn', 'n.', '报价；引用'],
      ['recruit', 'rɪˈkruːt', 'v.', '招聘'],
      ['reimbursement', 'ˌriːɪmˈbɜːsmənt', 'n.', '报销，偿还'],
      ['renewal', 'rɪˈnjuːəl', 'n.', '续签，更新'],
      ['reservation', 'ˌrezəˈveɪʃn', 'n.', '预订'],
      ['revenue', 'ˈrevənjuː', 'n.', '收入，营收'],
      ['schedule', 'ˈʃedjuːl', 'n.', '日程表'],
      ['shipment', 'ˈʃɪpmənt', 'n.', '装运，货物'],
      ['subscription', 'səbˈskrɪpʃn', 'n.', '订阅'],
      ['supplier', 'səˈplaɪə', 'n.', '供应商'],
      ['vacancy', 'ˈveɪkənsi', 'n.', '空缺职位'],
      ['warehouse', 'ˈweəhaʊs', 'n.', '仓库'],
      ['warranty', 'ˈwɒrənti', 'n.', '保修，保证'],
      ['workforce', 'ˈwɜːkfɔːs', 'n.', '劳动力'],
    ];
    const TOEIC_PHRASES = [
      ['in accordance with', '依照，根据'],
      ['as soon as possible', '尽快'],
      ['by the end of the day', '在今天下班前'],
      ['for your reference', '供您参考'],
      ['on behalf of', '代表'],
      ['in charge of', '负责'],
      ['ahead of schedule', '提前'],
      ['behind schedule', '落后于计划'],
      ['out of stock', '缺货'],
      ['in stock', '有现货'],
      ['place an order', '下订单'],
      ['take responsibility for', '承担…的责任'],
      ['in advance', '提前，预先'],
      ['at your earliest convenience', '在您方便时尽早'],
      ['due to', '由于'],
      ['in the event of', '万一，如果发生'],
      ['keep track of', '记录，跟踪'],
      ['follow up on', '跟进'],
      ['set up a meeting', '安排会议'],
      ['reach an agreement', '达成协议'],
      ['under construction', '在建设中'],
      ['in the meantime', '在此期间'],
      ['as requested', '按照要求'],
    ];
    const TOEIC_SENTENCES = [
      ['Please find the invoice attached to this email.', '请查收随此邮件附上的发票。'],
      ['We would like to schedule a meeting next Monday.', '我们想安排下周一开个会。'],
      ['The shipment is expected to arrive by Friday.', '货物预计周五前送达。'],
      ['Thank you for your prompt reply.', '感谢您的及时回复。'],
      ['The position requires at least three years of experience.', '该职位要求至少三年经验。'],
      ['Please confirm your reservation by tomorrow.', '请在明天前确认您的预订。'],
      ['The office will be closed for the holidays.', '办公室将在假期期间关闭。'],
      ['We apologize for the delay in delivery.', '我们为交货延迟致歉。'],
      ['All employees must attend the training session.', '所有员工必须参加培训。'],
      ['The budget was approved by the board last week.', '预算已于上周获董事会批准。'],
      ['Could you send me the latest price list?', '您能把最新的价目表发给我吗？'],
      ['The store is open from nine to six.', '商店营业时间为九点到六点。'],
    ];

    const ITEMS = [];
    const ITEMS_BY_ID = {};
    function addItems(deck, type, rows) {
      for (const r of rows) {
        const it = type === 'word'
          ? { en: r[0], ipa: r[1], pos: r[2], zh: r[3] }
          : { en: r[0], zh: r[1] };
        it.id = deck + ':' + type + ':' + it.en;
        it.deck = deck;
        it.type = type;
        ITEMS.push(it);
        ITEMS_BY_ID[it.id] = it;
      }
    }
    addItems('ielts', 'word', IELTS_WORDS);
    addItems('ielts', 'phrase', IELTS_PHRASES);
    addItems('ielts', 'sentence', IELTS_SENTENCES);
    addItems('toeic', 'word', TOEIC_WORDS);
    addItems('toeic', 'phrase', TOEIC_PHRASES);
    addItems('toeic', 'sentence', TOEIC_SENTENCES);
    // The letters a player actually types for an item: lower-case letters and digits only.
    for (const it of ITEMS) it.keys = it.en.toLowerCase().replace(/[^a-z0-9]/g, '');

// ───── 30-audio.js ─────
    // ───── Audio: everything is synthesised, no assets ─────
    const AU = { ctx: null, master: null, noise: null, music: null, utter: null };
    function auEnsure() {
      if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume().catch(() => {}); return AU.ctx; }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { AU.ctx = new AC(); } catch (e) { return null; }
      const c = AU.ctx;
      AU.master = c.createGain();
      AU.master.gain.value = 0.4;
      const comp = c.createDynamicsCompressor();
      AU.master.connect(comp);
      comp.connect(c.destination);
      const len = Math.floor(c.sampleRate * 1.2);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      AU.noise = buf;
      return c;
    }
    function auResume() { const c = auEnsure(); if (c && c.state === 'suspended') c.resume().catch(() => {}); }
    function tone(type, f0, f1, dur, vol, delay) {
      if (!SAVE.set.sfx) return;
      const c = auEnsure();
      if (!c) return;
      const t = c.currentTime + (delay || 0);
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(AU.master);
      o.start(t);
      o.stop(t + dur + 0.03);
    }
    function noise(dur, f0, f1, vol, delay) {
      if (!SAVE.set.sfx) return;
      const c = auEnsure();
      if (!c) return;
      const t = c.currentTime + (delay || 0);
      const s = c.createBufferSource();
      s.buffer = AU.noise;
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.setValueAtTime(f0, t);
      f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(f);
      f.connect(g);
      g.connect(AU.master);
      s.start(t);
      s.stop(t + dur + 0.03);
    }
    const sfx = {
      laser() { tone('sawtooth', 1500, 300, 0.09, 0.1); tone('square', 2200, 800, 0.05, 0.035); },
      key(n) { const f = 900 + Math.min(n, 14) * 55; tone('square', f, f * 0.6, 0.045, 0.05); tone('sawtooth', 1700, 420, 0.07, 0.06); },
      typo() { tone('square', 150, 110, 0.09, 0.09); },
      boom(big) { noise(big ? 0.55 : 0.3, big ? 2600 : 3400, 130, big ? 0.5 : 0.3); tone('sine', big ? 150 : 220, 36, big ? 0.45 : 0.24, 0.34); },
      good(n) { const b = 523.25 * Math.pow(2, Math.min(n, 14) / 12); tone('triangle', b, b, 0.12, 0.2); tone('triangle', b * 1.5, b * 1.5, 0.22, 0.18, 0.07); },
      bad() { tone('square', 190, 68, 0.26, 0.2); tone('sawtooth', 142, 58, 0.3, 0.13, 0.02); },
      breach() { noise(0.6, 900, 80, 0.5); tone('sawtooth', 120, 38, 0.5, 0.26); },
      wave() { [0, 4, 7, 12].forEach((s, i) => tone('triangle', 392 * Math.pow(2, s / 12), 392 * Math.pow(2, s / 12), 0.18, 0.16, i * 0.075)); },
      freeze() { tone('sine', 1900, 260, 0.55, 0.17); noise(0.5, 6500, 700, 0.13); },
      scan() { tone('sine', 880, 1760, 0.16, 0.13); tone('sine', 1320, 2640, 0.14, 0.09, 0.08); },
      click() { tone('square', 880, 660, 0.04, 0.06); },
      start() { tone('sawtooth', 110, 880, 0.55, 0.13); noise(0.65, 300, 5200, 0.15); },
      over() { [7, 3, 0, -5].forEach((s, i) => tone('triangle', 330 * Math.pow(2, s / 12), 330 * Math.pow(2, s / 12), 0.32, 0.19, i * 0.17)); },
    };
    // Ambient pad: Am – F – C – G, four seconds per chord, with a sparse pluck line.
    const CHORDS = [
      [110, 164.81, 220, 261.63, 329.63],
      [87.31, 130.81, 174.61, 220, 261.63],
      [130.81, 196, 261.63, 329.63, 392],
      [98, 146.83, 196, 246.94, 293.66],
    ];
    function musicStart() {
      if (AU.music) return;
      const c = auEnsure();
      if (!c) return;
      const out = c.createGain();
      out.gain.value = 0.0001;
      out.connect(AU.master);
      out.gain.exponentialRampToValueAtTime(0.15, c.currentTime + 2.5);
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 950;
      lp.Q.value = 0.6;
      lp.connect(out);
      let step = 0;
      const play = () => {
        const t0 = c.currentTime + 0.06;
        const ch = CHORDS[step % CHORDS.length];
        ch.forEach((f, i) => {
          for (const det of [-6, 7]) {
            const o = c.createOscillator();
            o.type = i < 2 ? 'sine' : 'triangle';
            o.frequency.value = f;
            o.detune.value = det;
            const g = c.createGain();
            const v = i < 2 ? 0.2 : 0.085;
            g.gain.setValueAtTime(0.0001, t0);
            g.gain.linearRampToValueAtTime(v, t0 + 1.1);
            g.gain.setValueAtTime(v, t0 + 2.7);
            g.gain.linearRampToValueAtTime(0.0001, t0 + 4.6);
            o.connect(g);
            g.connect(lp);
            o.start(t0);
            o.stop(t0 + 4.7);
          }
        });
        [0, 2, 4, 3, 1, 4].forEach((k, j) => {
          const t = t0 + j * 0.36;
          const o = c.createOscillator();
          o.type = 'sine';
          o.frequency.value = ch[k] * 2;
          const g = c.createGain();
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.06, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
          o.connect(g);
          g.connect(lp);
          o.start(t);
          o.stop(t + 1);
        });
        step++;
      };
      play();
      AU.music = { out, timer: setInterval(play, 2200) };
    }
    function musicStop() {
      const m = AU.music;
      if (!m) return;
      AU.music = null;
      clearInterval(m.timer);
      try {
        const c = AU.ctx;
        m.out.gain.cancelScheduledValues(c.currentTime);
        m.out.gain.setValueAtTime(Math.max(0.0001, m.out.gain.value), c.currentTime);
        m.out.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.6);
      } catch (e) { /* the context may already be gone */ }
      setTimeout(() => { try { m.out.disconnect(); } catch (e) { /* ignore */ } }, 900);
    }
    function musicSync() {
      const want = SAVE.set.music && (G.mode === 'title' || G.mode === 'playing');
      if (want) musicStart(); else musicStop();
    }
    function pickVoice() {
      try {
        const vs = speechSynthesis.getVoices() || [];
        return vs.find((v) => v.localService && /^en-(US|GB)/i.test(v.lang)) || vs.find((v) => /^en/i.test(v.lang)) || null;
      } catch (e) { return null; }
    }
    function speak(text) {
      if (!SAVE.set.voice || typeof speechSynthesis === 'undefined') return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.96;
        u.volume = 0.9;
        const v = pickVoice();
        if (v) u.voice = v;
        AU.utter = u; // keep a reference: Chrome may garbage-collect a live utterance
        speechSynthesis.speak(u);
      } catch (e) { /* speech is optional */ }
    }

// ───── 40-engine.js ─────
    // ───── Engine ─────
    const MONO = '"Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", Menlo, "DejaVu Sans Mono", monospace';
    const TYPE_COLOR = { word: '#3df2ff', phrase: '#ffb020', sentence: '#ff5c8a' };
    const MINT = '#6dffb0';
    const RED = '#ff3d6e';
    const MAX_SHIELD = 5;
    const FREEZE_COST = 6;
    const SCAN_COST = 4;
    const WAVE_SIZE = 6;
    const STORE_KEY = 'lexi-strike/v1';
    const REDUCED = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const ease = (k) => 1 - Math.pow(1 - clamp(k, 0, 1), 3);
    const rnd = (a, b) => a + Math.random() * (b - a);
    const shuffle = (arr) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    };
    const fmt = (n) => Math.round(n).toLocaleString('en-US');
    const mctx = document.createElement('canvas').getContext('2d');

    function defaultSave() {
      return {
        best: 0, plays: 0, streak: 0, day: '', mastery: {}, mistakes: {},
        set: { deck: 'mix', types: { word: true, phrase: true, sentence: true }, sfx: true, voice: true, music: false },
      };
    }
    function loadSave() {
      const base = defaultSave();
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) {
          const d = JSON.parse(raw);
          Object.assign(base, d);
          base.set = Object.assign(defaultSave().set, d.set || {});
          base.set.types = Object.assign(defaultSave().set.types, (d.set && d.set.types) || {});
        }
      } catch (e) { /* a corrupt save just starts over */ }
      return base;
    }
    const SAVE = loadSave();
    let saveTimer = 0;
    function persist() {
      clearTimeout(saveTimer);
      saveTimer = 0;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(SAVE)); } catch (e) { /* private mode */ }
    }
    function persistSoon() { if (!saveTimer) saveTimer = setTimeout(persist, 400); }

    const G = {
      W: 0, H: 0, dpr: 1, t: 0, mode: 'title', visible: true, focused: false,
      level: 1, score: 0, combo: 0, maxCombo: 0, shield: MAX_SHIELD, asked: 0, correct: 0, perfect: 0, typos: 0,
      q: null, qSeq: 0, eid: 0, nextQ: 0, overT: 0, toastT: 0, toastSeq: 0, bannerSeq: 0, bannerT: 0, scoreSeq: 0, hitStop: 0, pending: null,
      enemies: [], bolts: [], parts: [], rings: [], rays: [], glyphs: [], pops: [], timers: [], shots: [],
      lock: null, hover: null,
      ship: { x: 0, y: 0, vx: 0, ang: 0, cool: 0, recoil: 0, show: 0, hurt: 0 },
      ptr: { x: 0, y: 0, down: false, inside: false },
      power: { freeze: 0, scan: 0, frozen: 0 },
      fx: { trauma: 0, red: 0, white: 0, ab: 0, intro: 1 },
      scroll: [0, 0, 0],
      run: null,
      geo: { hud: 176, rise: 118, R: 900, cx: 0, cy: 0, spawnY: 0, shipY: 0, shipMin: 120, shipMax: 280, maxRows: 6 },
    };
    const SCROLL_SPEED = [5, 13, 32];

    // The React side reads this snapshot; the engine pushes only when a field really changes.
    const UI = { snap: {}, subs: new Set() };
    function uiSet(patch) {
      let changed = false;
      for (const k in patch) if (!Object.is(UI.snap[k], patch[k])) { changed = true; break; }
      if (!changed) return;
      UI.snap = Object.assign({}, UI.snap, patch);
      UI.subs.forEach((f) => f());
    }
    function uiGet() { return UI.snap; }
    function uiSub(f) { UI.subs.add(f); return () => UI.subs.delete(f); }
    function poolFor(deck, types, drill) {
      return ITEMS.filter((it) => (drill ? !!SAVE.mistakes[it.id] : (deck === 'mix' || it.deck === deck)) && types[it.type]);
    }
    function uiStats() {
      const set = SAVE.set;
      return {
        deck: set.deck, types: Object.assign({}, set.types), sfx: set.sfx, voice: set.voice, music: set.music,
        best: SAVE.best, streak: SAVE.streak, total: ITEMS.length,
        mastered: ITEMS.filter((it) => (SAVE.mastery[it.id] || 0) >= 3).length,
        mistakeCount: Object.keys(SAVE.mistakes).length,
        poolSize: poolFor(set.deck, set.types, false).length,
        notebook: Object.keys(SAVE.mistakes).map((id) => { const it = ITEMS_BY_ID[id]; return it ? { id, en: it.en, zh: it.zh, ok: SAVE.mistakes[id].ok || 0 } : null; }).filter(Boolean),
      };
    }
    UI.snap = Object.assign({
      mode: 'title', score: 0, combo: 0, shield: MAX_SHIELD, level: 1, progress: 0, prompt: null, toast: null,
      banner: null, results: null, frozen: false, drill: false, scoreSeq: 0, freeze: 0, scan: 0, short: false, coach: false, lock: { state: 'idle', typed: '' },
    }, uiStats());

    function limbY(x) {
      const g = G.geo;
      const dx = x - g.cx;
      return g.cy - Math.sqrt(Math.max(0, g.R * g.R - dx * dx));
    }
    function geoUpdate() {
      const { W, H } = G;
      const g = G.geo;
      g.rise = clamp(H * 0.145, 96, 134);
      g.R = Math.max(620, W * 2.1);
      g.cx = W / 2;
      g.cy = H + g.R - g.rise;
      g.shipY = H - clamp(g.rise * 0.42, 40, 58) - 8;
      g.spawnY = g.hud + 30;
      g.shipMin = Math.min(118, W * 0.31);
      g.shipMax = W - g.shipMin;
      g.maxRows = Math.max(0, Math.floor((limbY(g.cx) - 34 - g.spawnY) / 62));
      if (!G.ship.x) G.ship.x = W / 2;
      G.ship.x = W / 2;
      G.ship.y = g.shipY;
    }
    function setHud(h) { if (Math.abs(h - G.geo.hud) > 1) { G.geo.hud = h; geoUpdate(); } }

    function syncHud() {
      uiSet({
        score: G.score, combo: G.combo, shield: G.shield, level: G.level, progress: G.correct % WAVE_SIZE,
        freeze: G.power.freeze, scan: G.power.scan, frozen: G.power.frozen > 0, scoreSeq: ++G.scoreSeq,
      });
    }
    function toast(kind, en, zh, sub, dur, right, y) {
      uiSet({ toast: { seq: ++G.toastSeq, kind, en, zh, sub: sub || '', right: right || '', y: y === undefined ? 0.64 : y } });
      G.toastT = dur || 1.2;
    }
    function banner(n) { uiSet({ banner: { seq: ++G.bannerSeq, n } }); G.bannerT = 1.7; }
    function after(delay, fn) { G.timers.push({ at: G.t + delay, fn }); }

    // ───── Run lifecycle ─────
    function startRun(drill) {
      const set = SAVE.set;
      const pool = poolFor(set.deck, set.types, !!drill);
      if (!pool.length) return false;
      G.run = { pool, recent: [], retry: [], missed: [], drill: !!drill };
      G.level = 1; G.score = 0; G.combo = 0; G.maxCombo = 0; G.shield = MAX_SHIELD;
      G.asked = 0; G.correct = 0; G.perfect = 0; G.typos = 0;
      G.enemies.length = 0; G.bolts.length = 0; G.parts.length = 0; G.rings.length = 0;
      G.glyphs.length = 0; G.pops.length = 0; G.timers.length = 0; G.rays.length = 0;
      G.lock = null; G.hover = null; G.q = null; G.pending = null; G.overT = 0; G.toastT = 0; G.hitStop = 0;
      G.power.freeze = 0; G.power.scan = 0; G.power.frozen = 0;
      G.fx.intro = 0; G.fx.red = 0; G.fx.white = 0; G.fx.trauma = 0; G.fx.ab = 0;
      G.ship.show = 0;
      G.mode = 'playing';
      G.nextQ = 1.3;
      auResume();
      sfx.start();
      musicSync();
      uiSet(Object.assign({
        mode: 'playing', score: 0, combo: 0, shield: MAX_SHIELD, level: 1, progress: 0, prompt: null, toast: null,
        results: null, frozen: false, drill: !!drill, scoreSeq: ++G.scoreSeq, freeze: 0, scan: 0, short: false, coach: false,
      }, uiStats()));
      banner(1);
      return true;
    }
    function quit() {
      G.mode = 'title';
      G.enemies.length = 0; G.bolts.length = 0; G.timers.length = 0; G.lock = null; G.hover = null; G.q = null; G.pending = null;
      G.power.frozen = 0; G.fx.ab = 0;
      musicSync();
      uiSet(Object.assign({ mode: 'title', prompt: null, toast: null, banner: null, results: null, frozen: false, coach: false }, uiStats()));
    }
    function togglePause() {
      if (G.mode === 'playing') { G.mode = 'paused'; G.ptr.down = false; }
      else if (G.mode === 'paused') { G.mode = 'playing'; auResume(); }
      else return;
      musicSync();
      uiSet({ mode: G.mode });
    }
    function setActive(visible, focused) {
      G.visible = visible;
      G.focused = focused;
      if ((!visible || !focused) && G.mode === 'playing') togglePause();
    }
    function gameOver(cleared) {
      G.mode = 'over';
      G.ptr.down = false;
      const acc = G.asked ? Math.round((G.correct / G.asked) * 100) : 0;
      const rank = cleared || (acc >= 95 && G.correct >= 15) ? 'S' : acc >= 85 ? 'A' : acc >= 70 ? 'B' : 'C';
      const best = G.score > SAVE.best;
      if (best) SAVE.best = G.score;
      SAVE.plays++;
      const today = new Date().toISOString().slice(0, 10);
      if (SAVE.day !== today) {
        const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        SAVE.streak = SAVE.day === y ? SAVE.streak + 1 : 1;
        SAVE.day = today;
      }
      persist();
      const missed = [];
      for (const it of G.run.missed) if (!missed.includes(it)) missed.push(it);
      uiSet(Object.assign({
        mode: 'over', prompt: null, banner: null, frozen: false,
        results: {
          score: G.score, acc, rank, maxCombo: G.maxCombo, level: G.level, correct: G.correct, asked: G.asked,
          perfect: G.perfect, missed: missed.slice(0, 60), cleared: !!cleared, best, typos: G.typos,
        },
      }, uiStats()));
      sfx.over();
      musicSync();
    }

    // ───── Question building ─────
    function similar(a, b) {
      if (a.zh === b.zh || a.zh.includes(b.zh) || b.zh.includes(a.zh)) return true;
      return a.keys.slice(0, 5) === b.keys.slice(0, 5);
    }
    function pickTarget() {
      const run = G.run;
      const due = run.retry.filter((r) => r.after <= 0);
      if (due.length) {
        const r = due[Math.floor(Math.random() * due.length)];
        run.retry.splice(run.retry.indexOf(r), 1);
        return ITEMS_BY_ID[r.id];
      }
      let list = run.pool.filter((it) => !run.recent.includes(it.id));
      if (!list.length) list = run.pool.slice();
      if (!list.length) return null;
      let total = 0;
      const w = list.map((it) => {
        const m = SAVE.mastery[it.id] || 0;
        const x = (4 - m) + (SAVE.mistakes[it.id] ? 5 : 0) + (m === 0 ? 2 : 0);
        total += x;
        return x;
      });
      let r = Math.random() * total;
      for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
      return list[list.length - 1];
    }
    function pickDistractors(target, n) {
      const run = G.run;
      const out = [];
      // Words and phrases keep unique first letters so one keystroke locks exactly one plate;
      // sentences are long enough that the nearest match is good enough.
      const strict = target.type !== 'sentence';
      const firsts = new Set([target.keys[0]]);
      const score = (it) => {
        let s = Math.random() * 2;
        if (it.type === target.type) s += 5;
        if (target.type === 'word' && it.type === 'word') {
          if (it.pos === target.pos) s += 1.5;
          s -= Math.min(3, Math.abs(it.en.length - target.en.length) * 0.35);
        }
        return s;
      };
      const usable = (it) => it.id !== target.id && !similar(it, target) && !(strict && firsts.has(it.keys[0]));
      let pool = run.pool.filter(usable).map((it) => [score(it), it]).sort((a, b) => b[0] - a[0]);
      if (pool.length < n) {
        const extra = ITEMS.filter((it) => usable(it) && !pool.some((p) => p[1] === it))
          .map((it) => [score(it) - 3, it]).sort((a, b) => b[0] - a[0]);
        pool = pool.concat(extra);
      }
      for (const [, it] of pool) {
        if (out.length >= n) break;
        if (strict && firsts.has(it.keys[0])) continue;
        out.push(it);
        firsts.add(it.keys[0]);
      }
      return out;
    }
    function plateFont(type) {
      const k = clamp(G.W / 380, 0.86, 1.14);
      return type === 'sentence' ? `600 ${Math.round(13.5 * k)}px ${MONO}` : `700 ${Math.round((type === 'phrase' ? 15 : 16) * k)}px ${MONO}`;
    }
    function layout(items) {
      const W = G.W;
      const margin = 10;
      const boxes = items.map((it) => {
        const font = plateFont(it.type);
        const avail = it.type === 'sentence' ? Math.min(W - 36, Math.round(W * 0.82)) : W - margin * 2;
        mctx.font = font;
        let lines = [it.en];
        if (mctx.measureText(it.en).width > avail - 34) {
          const words = it.en.split(' ');
          let best = 1;
          let bestDiff = 1e9;
          for (let i = 1; i < words.length; i++) {
            const d = Math.abs(mctx.measureText(words.slice(0, i).join(' ')).width - mctx.measureText(words.slice(i).join(' ')).width);
            if (d < bestDiff) { bestDiff = d; best = i; }
          }
          lines = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
        }
        const tw = Math.max(...lines.map((l) => mctx.measureText(l).width));
        return { it, font, lines, w: Math.min(avail, Math.ceil(tw) + 32), h: lines.length > 1 ? 52 : 32 };
      });
      // At most half the options per row (rounded up), so a formation always has depth, never one flat line.
      const maxW = Math.max(...boxes.map((b) => b.w));
      const perRow = Math.max(1, Math.min(Math.ceil(boxes.length / 2), Math.floor((W - margin * 2 + 8) / (maxW + 8))));
      const rows = [];
      for (let i = 0; i < boxes.length; i += perRow) rows.push(boxes.slice(i, i + perRow));
      // One width per row: equal cards read as a formation, ragged ones read as accidents.
      for (const r of rows) { const mw = Math.max(...r.map((b) => b.w)); for (const b of r) b.w = mw; }
      // Sentences sit one per row, so they also need one width across rows or the stack looks ragged.
      if (boxes.some((b) => b.it.type === 'sentence')) {
        const sw = Math.max(...boxes.filter((b) => b.it.type === 'sentence').map((b) => b.w));
        for (const b of boxes) if (b.it.type === 'sentence') b.w = sw;
      }
      const top = G.geo.spawnY;
      const span = Math.max(120, limbY(W / 2) - 150 - top);
      const pitch = rows.length <= 1 ? 0 : rows.length === 2 ? Math.min(170, span) : clamp(span / (rows.length - 1), 66, 118);
      let front = top;
      rows.forEach((r, ri) => {
        const sum = r.reduce((s, b) => s + b.w, 0);
        const gap = (W - margin * 2 - sum) / r.length;
        let x = margin + gap / 2;
        const rh = Math.max(...r.map((b) => b.h));
        const ry = top + ri * pitch;
        r.forEach((b, ci) => {
          b.x0 = x + b.w / 2;
          x += b.w + gap;
          b.y = ry + rh / 2;
          b.ri = ri;
          b.ci = ci;
        });
        front = ry + rh;
      });
      return { boxes, front };
    }
    function waveTime() { return Math.max(4.6, 11 - (G.level - 1) * 0.65); }
    function ask() {
      const run = G.run;
      for (const r of run.retry) r.after--;
      const target = pickTarget();
      if (!target) { gameOver(true); return; }
      if (G.geo.maxRows < 1) {
        G.mode = 'paused';
        uiSet({ mode: 'paused', short: true });
        return;
      }
      let want = target.type === 'sentence' ? (G.level < 4 ? 2 : 3) : G.level < 3 ? 3 : G.level < 7 ? 4 : 5;
      want = Math.max(1, Math.min(want, G.geo.maxRows));
      const opts = [target].concat(pickDistractors(target, want - 1));
      // The prompt goes to the DOM first; the plates are laid out on the next frame, once the
      // HUD's measured height for this prompt is known.
      G.pending = { target, opts, q: { target, t0: 0, resolved: false, wrong: 0, speed: 0, seq: ++G.qSeq, typed: false } };
      G.asked++;
      run.recent.push(target.id);
      if (run.recent.length > 16) run.recent.shift();
      uiSet({ prompt: { seq: G.pending.q.seq, id: target.id, type: target.type, deck: target.deck, zh: target.zh, pos: target.pos || '', ipa: target.ipa || '' }, short: false, coach: G.asked <= 2 && !run.drill, lock: { state: 'idle', typed: '' } });
    }
    function spawnPending() {
      const p = G.pending;
      G.pending = null;
      const target = p.target;
      const q = p.q;
      q.t0 = G.t;
      const lay = layout(shuffle(p.opts));
      for (const e of G.enemies.slice()) killEnemy(e, 'chain', rnd(0, 0.14));
      G.enemies.length = 0;
      G.lock = null;
      G.hover = null;
      for (const b of lay.boxes) {
        const keyPos = [];
        b.lines.forEach((ln, li) => { for (let ci = 0; ci < ln.length; ci++) if (/[a-z0-9]/i.test(ln[ci])) keyPos.push([li, ci]); });
        G.enemies.push({
          id: ++G.eid, it: b.it, isTarget: b.it === target, type: b.it.type, text: b.it.en, lines: b.lines, font: b.font,
          w: b.w, h: b.h, x: b.x0, x0: b.x0, y: b.y, ph: rnd(0, 6.28), born: G.t + 0.1 + b.ri * 0.17 + b.ci * 0.06,
          a: 0, reveal: false, dead: false, kick: 0, keyPos,
        });
      }
      q.speed = Math.max(8, (limbY(G.geo.cx) - 10 - lay.front) / waveTime());
      G.q = q;
    }

    // ───── Effects (spawned here, drawn by the renderer) ─────
    function sparks(x, y, col, n, speed) {
      if (G.parts.length > 520) n = Math.min(n, 4);
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283;
        const v = speed * (0.25 + Math.random() * 0.9);
        G.parts.push({ kind: 'spark', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.3 + Math.random() * 0.5, col, s: 1 + Math.random() * 1.8, drag: 2.6 });
      }
    }
    function shards(x, y, col, n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * 6.283;
        const v = 90 + Math.random() * 220;
        G.parts.push({ kind: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: 0.4 + Math.random() * 0.4, col, len: 4 + Math.random() * 8, rot: a, vr: rnd(-12, 12), drag: 1.8 });
      }
    }
    function pop(x, y, text, col, size, pill) { G.pops.push({ x, y, vy: -74, text, col, size: size || 18, pill: !!pill, life: 0, max: 0.95 }); }
    function explode(e, kind) {
      const big = kind === 'good' || kind === 'bad';
      const col = kind === 'bad' ? RED : kind === 'scan' ? '#9fb4d6' : kind === 'good' ? MINT : TYPE_COLOR[e.type];
      const x = clamp(e.x, 48, G.W - 48);
      const y = e.y;
      if (big) {
        // The real hit: white core, thin shockwave, colour ring, rays and embers.
        G.parts.push({ kind: 'core', x, y, vx: 0, vy: 0, life: 0, max: 0.05, col: '#ffffff', r: 30 });
        G.rings.push({ x, y, r: 22, max: 128, life: 0, dur: 0.3, col: '#ffffff', w: 1 });
        G.rings.push({ x, y, r: 8, max: 104, life: 0, dur: 0.42, col, w: 2.4 });
        G.rings.push({ x, y, r: 4, max: 68, life: -0.06, dur: 0.36, col: '#ffffff', w: 1.4 });
        G.rays.push({ x, y, r0: 12, r1: 190, n: 12, rot: rnd(0, 6.28), life: 0, dur: 0.3, col });
        sparks(x, y, col, 26, 380);
        for (let i = 0; i < 9; i++) {
          const a = Math.random() * 6.283;
          const v = 60 + Math.random() * 190;
          G.parts.push({ kind: 'ember', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0, max: 0.7 + Math.random() * 0.6, col, drag: 1.6, g: 170 });
        }
        G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.22, col, r: 130 });
      } else {
        // Decoys leave only a small puff, so the real hit still reads as the big one.
        G.rings.push({ x, y, r: 5, max: kind === 'scan' ? 30 : 38, life: 0, dur: 0.28, col, w: 1.4 });
        sparks(x, y, col, kind === 'scan' ? 5 : 7, kind === 'scan' ? 130 : 180);
        G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.14, col, r: 34 });
      }
      shards(x, y - e.h / 2 - 16, '#ffffff', big ? 10 : 3);
      const size = parseFloat((e.font.match(/(\d+)px/) || [0, 15])[1]);
      mctx.font = e.font;
      // Only the real hit scatters its letters; a decoy puff breaking into text reads as debris.
      if (big) e.lines.forEach((ln, li) => {
        const tw = mctx.measureText(ln).width;
        let gx = e.x - tw / 2;
        const oy = e.lines.length > 1 ? (li - 0.5) * (size + 4) : 0;
        for (const ch of ln) {
          const w = mctx.measureText(ch).width;
          if (ch !== ' ') G.glyphs.push({ ch, x: gx + w / 2, y: e.y + oy, vx: rnd(-230, 230), vy: rnd(-250, -40), rot: 0, vr: rnd(-11, 11), life: 0, max: rnd(0.4, 0.6), col: '#e9f6ff', font: e.font, a: 0.9 });
          gx += w;
        }
      });
      if (big) G.fx.trauma = Math.min(1, G.fx.trauma + (kind === 'bad' ? 0.55 : 0.3));
    }
    function killEnemy(e, kind, delay) {
      if (e.dead) return;
      e.dead = true;
      const i = G.enemies.indexOf(e);
      if (i >= 0) G.enemies.splice(i, 1);
      if (G.lock && G.lock.e === e) G.lock = null;
      if (G.hover === e) G.hover = null;
      if (delay > 0) after(delay, () => explode(e, kind)); else explode(e, kind);
    }
    function burn(x, y) {
      G.parts.push({ kind: 'flash', x, y, vx: 0, vy: 0, life: 0, max: 0.24, col: '#ff8a4a', r: 36 });
      sparks(x, y, '#ffb020', 10, 190);
    }

    // ───── Combat ─────
    function launch(sx, sy, dx, dy, target, final, typed) {
      G.bolts.push({ x: sx + dx * 16, y: sy + dy * 16, dx, dy, target, final, typed, speed: 2600 });
      G.parts.push({ kind: 'flash', x: sx + dx * 20, y: sy + dy * 20, vx: 0, vy: 0, life: 0, max: 0.08, col: '#c8fbff', r: 15 });
      G.ship.recoil = Math.max(G.ship.recoil, final ? 1 : 0.55);
    }
    function nose() {
      const s = G.ship;
      return [s.x + Math.sin(s.ang) * 34, s.y - Math.cos(s.ang) * 34];
    }
    function pickEnemy(x, y) {
      let best = null;
      let bestD = 1e9;
      for (const e of G.enemies) {
        if (e.dead || e.a < 0.5) continue;
        if (Math.abs(x - e.x) <= e.w / 2 + 8 && Math.abs(y - e.y) <= e.h / 2 + 12) {
          const d = Math.hypot(x - e.x, y - e.y);
          if (d < bestD) { bestD = d; best = e; }
        }
      }
      return best;
    }
    function fire() {
      if (G.mode !== 'playing' || !G.q || G.q.resolved || G.ship.cool > 0) return;
      G.ship.cool = 0.17;
      const [sx, sy] = nose();
      const e = G.hover;
      if (e && G.lock && G.lock.e !== e) G.lock = null;
      let dx;
      let dy;
      if (e) { dx = e.x - sx; dy = e.y - sy; } else { dx = G.ptr.x - sx; dy = Math.min(G.ptr.y, sy - 70) - sy; }
      const d = Math.hypot(dx, dy) || 1;
      launch(sx, sy, dx / d, dy / d, e, !!e, false);
      sfx.laser();
    }
    function typeKey(ch) {
      if (G.mode !== 'playing' || !G.q || G.q.resolved) return;
      let lk = G.lock;
      if (!lk) {
        const cands = G.enemies.filter((e) => !e.dead && e.a > 0.3 && e.it.keys[0] === ch);
        if (!cands.length) { misfire(null); return; }
        cands.sort((a, b) => b.y - a.y);
        lk = G.lock = { e: cands[0], n: 0 };
      }
      const e = lk.e;
      const keys = e.it.keys;
      if (keys[lk.n] !== ch) { misfire(e); return; }
      lk.n++;
      G.q.typed = true;
      const last = lk.n >= keys.length;
      const kp = e.keyPos[lk.n - 1];
      uiSet({ lock: { state: 'typing', typed: last ? e.text : e.lines[kp[0]].slice(0, kp[1] + 1) } });
      const [sx, sy] = nose();
      const dx = e.x - sx;
      const dy = e.y - sy;
      const d = Math.hypot(dx, dy) || 1;
      launch(sx, sy, dx / d, dy / d, e, last, true);
      sfx.key(lk.n);
    }
    function misfire(e) {
      G.typos++;
      if (e) e.kick = 1;
      sfx.typo();
      G.fx.trauma = Math.min(1, G.fx.trauma + 0.1);
    }
    function unlock() { G.lock = null; if (G.mode === 'playing' && G.q && !G.q.resolved) uiSet({ lock: { state: 'idle', typed: '' } }); }
    function recordResult(it, ok) {
      const m = SAVE.mastery;
      const cur = m[it.id] || 0;
      if (ok) {
        m[it.id] = Math.min(3, cur + 1);
        const mm = SAVE.mistakes[it.id];
        if (mm) { mm.ok = (mm.ok || 0) + 1; if (mm.ok >= 2) delete SAVE.mistakes[it.id]; }
      } else {
        m[it.id] = Math.max(0, cur - 1);
        const mm = SAVE.mistakes[it.id] || { n: 0, ok: 0 };
        mm.n++;
        mm.ok = 0;
        mm.at = Date.now();
        SAVE.mistakes[it.id] = mm;
        G.run.missed.push(it);
        G.run.retry.push({ id: it.id, after: 3 });
      }
      persistSoon();
    }
    function revealAnswer(kind) {
      const q = G.q;
      const tg = q.target;
      for (const e of G.enemies.slice()) {
        if (e.dead) continue;
        if (e.isTarget) { e.reveal = true; e.revealT = G.t; } else killEnemy(e, 'chain', rnd(0.02, 0.16));
      }
      toast(kind, tg.en, tg.zh, tg.ipa ? tg.pos + '  ·  ' + tg.ipa : '', kind === 'good' ? 1.05 : 1.6);
      uiSet({ lock: { state: kind === 'good' ? 'hit' : 'wrong', typed: '' } });
      if (kind === 'good') speak(tg.en);
    }
    function hitEnemy(e, typed) {
      const q = G.q;
      if (e.dead || !q || q.resolved) return;
      if (e.isTarget) {
        q.resolved = true;
        const dtq = G.t - q.t0;
        const perfect = dtq < 1.7 && q.wrong === 0;
        G.combo++;
        if (G.combo > G.maxCombo) G.maxCombo = G.combo;
        G.correct++;
        if (perfect) G.perfect++;
        const mult = 1 + Math.min(G.combo, 20) * 0.1;
        const base = e.type === 'sentence' ? 220 : e.type === 'phrase' ? 150 : 100;
        const quick = Math.round(clamp(1 - dtq / 9, 0, 1) * 60);
        let pts = (base + quick) * mult * (perfect ? 1.5 : 1) * (typed ? 1.4 : 1);
        pts = Math.round(pts / 10) * 10;
        G.score += pts;
        G.power.freeze = Math.min(FREEZE_COST, G.power.freeze + 1);
        G.power.scan = Math.min(SCAN_COST, G.power.scan + 1);
        killEnemy(e, 'good');
        const py = e.y - e.h / 2 - 30;
        pop(e.x, py, '+' + fmt(pts), perfect ? '#ffffff' : '#ffb020', perfect ? 23 : 19);
        if (perfect) pop(e.x, py - 25, tr('perfect'), MINT, 14);
        if (typed) pop(e.x, e.y + e.h / 2 + 12, tr('typedBonus'), '#ffb020', 13, true);
        sfx.boom(e.type === 'sentence');
        sfx.good(G.combo);
        G.hitStop = e.type === 'sentence' ? 0.1 : 0.05;
        G.fx.white = REDUCED ? 0.1 : 0.3;
        G.fx.ab = 0.8;
        revealAnswer('good');
        recordResult(q.target, true);
        if (G.correct % WAVE_SIZE === 0) {
          G.level++;
          if (G.shield < MAX_SHIELD) { G.shield++; pop(G.ship.x, G.ship.y - 46, tr('shieldUp'), '#3df2ff', 14); }
          G.nextQ = 1.65;
          after(0.35, () => { banner(G.level); sfx.wave(); });
        } else G.nextQ = 0.62;
        syncHud();
      } else {
        q.wrong++;
        G.combo = 0;
        G.shield--;
        G.ship.hurt = 1;
        G.fx.red = 0.8;
        G.fx.trauma = Math.min(1, G.fx.trauma + 0.5);
        G.fx.ab = 0.32;
        sfx.bad();
        sfx.boom(false);
        killEnemy(e, 'bad');
        toast('wrong', e.it.en, e.it.zh, '', 1.7, q.target.en);
        uiSet({ lock: { state: 'wrong', typed: '' } });
        for (const o of G.enemies) if (o.isTarget && !o.dead) o.reveal = true;
        if (G.shield <= 0) {
          q.resolved = true;
          G.overT = 1.15;
          revealAnswer('breach');
          recordResult(q.target, false);
        }
        syncHud();
      }
    }
    function breach(e) {
      const q = G.q;
      q.resolved = true;
      G.combo = 0;
      G.shield--;
      G.ship.hurt = 1;
      G.fx.red = 1;
      G.fx.trauma = 1;
      sfx.breach();
      const ly = limbY(e.x);
      G.rings.push({ x: e.x, y: ly, r: 6, max: 120, life: 0, dur: 0.6, col: RED, w: 3 });
      burn(e.x, ly);
      revealAnswer('breach');
      recordResult(q.target, false);
      G.nextQ = 1.5;
      if (G.shield <= 0) G.overT = 1.3;
      syncHud();
    }
    function useFreeze() {
      if (G.mode !== 'playing' || G.power.freeze < FREEZE_COST || G.power.frozen > 0 || !G.q) return false;
      G.power.freeze = 0;
      G.power.frozen = 4.2;
      G.rings.push({ x: G.ship.x, y: G.ship.y, r: 12, max: Math.hypot(G.W, G.H), life: 0, dur: 0.75, col: '#3df2ff', w: 3 });
      G.fx.white = REDUCED ? 0.1 : 0.28;
      sfx.freeze();
      toast('info', tr('frozen'), '', '', 0.9);
      syncHud();
      return true;
    }
    function useScan() {
      if (G.mode !== 'playing' || G.power.scan < SCAN_COST || !G.q || G.q.resolved) return false;
      G.power.scan = 0;
      G.power.frozen = 0; // a scan replaces the freeze, never stacks on it
      G.sweep = { life: 0, dur: 0.55 };
      const wrong = shuffle(G.enemies.filter((e) => !e.dead && !e.isTarget));
      const n = Math.max(1, Math.ceil(wrong.length / 2));
      wrong.slice(0, n).forEach((e, i) => killEnemy(e, 'scan', i * 0.09));
      sfx.scan();
      toast('info', tr('scanned'), '', '', 0.9);
      syncHud();
      return true;
    }

    // ───── Frame update ─────
    function update(dt) {
      G.t += dt;
      const fx = G.fx;
      fx.trauma = Math.max(0, fx.trauma - dt * 1.9);
      fx.red = Math.max(0, fx.red - dt * 4);
      fx.white = Math.max(0, fx.white - dt * 4.5);
      fx.ab = Math.max(0, fx.ab - dt * 7);
      if (G.sweep) { G.sweep.life += dt; if (G.sweep.life >= G.sweep.dur) G.sweep = null; }
      for (let i = G.timers.length - 1; i >= 0; i--) {
        if (G.timers[i].at <= G.t) { const tm = G.timers[i]; G.timers.splice(i, 1); tm.fn(); }
      }
      if (G.toastT > 0) { G.toastT -= dt; if (G.toastT <= 0) uiSet({ toast: null }); }
      if (G.bannerT > 0) { G.bannerT -= dt; if (G.bannerT <= 0) uiSet({ banner: null }); }
      if (G.mode === 'paused') return;
      if (fx.intro < 1) fx.intro = Math.min(1, fx.intro + dt / 1.15);
      const boost = 1 + (1 - ease(fx.intro)) * 16;
      for (let i = 0; i < 3; i++) G.scroll[i] += SCROLL_SPEED[i] * boost * dt;

      const s = G.ship;
      const geo = G.geo;
      s.show = Math.min(1, s.show + dt * 2.4);
      s.x = G.W / 2;
      s.y = geo.shipY;
      s.hurt = Math.max(0, s.hurt - dt * 4.5);
      // The ship holds the centre line and turns its nose toward the aim point.
      let want = Math.sin(G.t * 0.6) * 0.05;
      if (G.mode === 'playing' && G.ptr.inside) want = clamp(Math.atan2(G.ptr.x - s.x, s.y - G.ptr.y), -0.7, 0.7);
      s.ang += (want - s.ang) * (1 - Math.exp(-dt * 14));
      s.vx = (want - s.ang) * 600;
      s.cool = Math.max(0, s.cool - dt);
      s.recoil = Math.max(0, s.recoil - dt * 9);
      if (s.show >= 1 && G.parts.length < 420 && Math.random() < dt * 70) {
        const ca = Math.cos(s.ang);
        const sa = Math.sin(s.ang);
        for (const ex of [-9, 9]) {
          const px = s.x + ex * ca - 24 * sa;
          const py = s.y + ex * sa + 24 * ca;
          G.parts.push({ kind: 'spark', x: px + rnd(-1.5, 1.5), y: py, vx: -sa * rnd(130, 240) + rnd(-14, 14), vy: ca * rnd(130, 240), life: 0, max: rnd(0.18, 0.36), col: Math.random() < 0.5 ? '#3df2ff' : '#c8fbff', s: rnd(1.2, 2.6), drag: 1.2 });
        }
      }
      G.hover = G.mode === 'playing' && G.ptr.inside && G.q && !G.q.resolved ? pickEnemy(G.ptr.x, G.ptr.y) : null;
      if (G.ptr.down) fire();
      if (G.pending) spawnPending();

      if (G.mode === 'playing') {
        if (G.overT > 0) { G.overT -= dt; if (G.overT <= 0) { gameOver(false); return; } }
        else if (!G.q || G.q.resolved) { G.nextQ -= dt; if (G.nextQ <= 0) { G.q = null; ask(); } }
      }
      if (G.power.frozen > 0) {
        G.power.frozen -= dt;
        if (Math.random() < dt * 26) G.parts.push({ kind: 'spark', x: rnd(0, G.W), y: rnd(0, G.H * 0.8), vx: rnd(-10, 10), vy: rnd(12, 34), life: 0, max: rnd(0.7, 1.3), col: '#e8fbff', s: rnd(1, 2), drag: 0 });
        if (G.power.frozen <= 0) { G.power.frozen = 0; syncHud(); }
      }
      const q = G.q;
      const slow = G.power.frozen > 0 ? 0.12 : 1;
      for (let i = G.enemies.length - 1; i >= 0; i--) {
        const e = G.enemies[i];
        if (G.t < e.born) continue;
        e.a = Math.min(1, e.a + dt * 6);
        e.kick = Math.max(0, e.kick - dt * 5);
        e.y += (q ? q.speed : 0) * slow * dt;
        e.x = e.x0 + Math.sin(G.t * 1.25 + e.ph) * 5;
        const ly = limbY(e.x);
        if (q && !q.resolved && e.y + e.h / 2 >= ly - 8) { breach(e); break; }
        if (e.y - e.h / 2 > ly + 34) {
          G.enemies.splice(i, 1);
          burn(e.x, ly);
          if (G.lock && G.lock.e === e) G.lock = null;
        }
      }
      for (let i = G.bolts.length - 1; i >= 0; i--) {
        const b = G.bolts[i];
        const e = b.target;
        const step = b.speed * dt;
        if (e && !e.dead) {
          const tx2 = e.x - b.x;
          const ty2 = e.y - b.y;
          const d = Math.hypot(tx2, ty2) || 1;
          b.dx = tx2 / d;
          b.dy = ty2 / d;
          if (d <= step + 12) {
            G.bolts.splice(i, 1);
            if (b.final) hitEnemy(e, b.typed);
            else { e.kick = 0.45; sparks(e.x + rnd(-e.w / 3, e.w / 3), e.y + e.h / 2, TYPE_COLOR[e.type], 4, 150); }
            continue;
          }
          b.x += b.dx * step;
          b.y += b.dy * step;
        } else {
          b.target = null;
          b.x += b.dx * step;
          b.y += b.dy * step;
          if (b.y < -60 || b.x < -60 || b.x > G.W + 60 || b.y > G.H + 60) G.bolts.splice(i, 1);
        }
      }
      for (let i = G.parts.length - 1; i >= 0; i--) {
        const p = G.parts[i];
        p.life += dt;
        if (p.life >= p.max) { G.parts.splice(i, 1); continue; }
        if (p.kind === 'flash') continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const dr = Math.exp(-dt * p.drag);
        p.vx *= dr;
        p.vy *= dr;
        if (p.kind === 'shard') { p.vy += 260 * dt; p.rot += p.vr * dt; }
        if (p.kind === 'ember') p.vy += p.g * dt;
      }
      for (let i = G.rays.length - 1; i >= 0; i--) {
        const r = G.rays[i];
        r.life += dt;
        if (r.life >= r.dur) G.rays.splice(i, 1);
      }
      for (let i = G.rings.length - 1; i >= 0; i--) {
        const r = G.rings[i];
        r.life += dt;
        if (r.life >= r.dur) G.rings.splice(i, 1);
      }
      for (let i = G.glyphs.length - 1; i >= 0; i--) {
        const g = G.glyphs[i];
        g.life += dt;
        if (g.life >= g.max) { G.glyphs.splice(i, 1); continue; }
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.vy += 300 * dt;
        g.rot += g.vr * dt;
      }
      for (let i = G.pops.length - 1; i >= 0; i--) {
        const p = G.pops[i];
        p.life += dt;
        if (p.life >= p.max) { G.pops.splice(i, 1); continue; }
        p.y += p.vy * dt * (1 - p.life / p.max);
      }
      for (let i = G.shots.length - 1; i >= 0; i--) {
        const sh = G.shots[i];
        sh.life += dt;
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        if (sh.life >= sh.max) G.shots.splice(i, 1);
      }
      if (Math.random() < dt * 0.22 && G.mode !== 'paused') {
        G.shots.push({ x: rnd(0, G.W), y: rnd(-20, G.H * 0.4), vx: rnd(-260, -120), vy: rnd(160, 300), life: 0, max: rnd(0.5, 0.9) });
      }
    }

// ───── 50-render.js ─────
    // ───── Renderer ─────
    const DISPLAY = 'Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", "Segoe UI", sans-serif';
    let cv = null;
    let ctx = null;
    let bloomA = null;
    let bloomB = null;
    let neb = null;
    let vig = null;
    let rvig = null;
    let fvig = null;
    let glow = null;
    let glowA = null;
    let glowR = null;
    let scan = null;
    let scanPat = null;
    function makeCanvas(w, h) {
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w));
      c.height = Math.max(1, Math.round(h));
      return c;
    }
    function mulberry32(a) {
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    function rr(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.lineTo(x + w - r, y);
      c.quadraticCurveTo(x + w, y, x + w, y + r);
      c.lineTo(x + w, y + h - r);
      c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      c.lineTo(x + r, y + h);
      c.quadraticCurveTo(x, y + h, x, y + h - r);
      c.lineTo(x, y + r);
      c.quadraticCurveTo(x, y, x + r, y);
      c.closePath();
    }
    function attach(canvas) {
      cv = canvas;
      ctx = canvas.getContext('2d', { alpha: false });
      const sprite = (c2, mid) => {
        const s = makeCanvas(48, 48);
        const g = s.getContext('2d');
        const gg = g.createRadialGradient(24, 24, 0, 24, 24, 24);
        gg.addColorStop(0, `rgba(${c2},1)`);
        gg.addColorStop(0.25, `rgba(${c2},${mid})`);
        gg.addColorStop(1, `rgba(${c2},0)`);
        g.fillStyle = gg;
        g.fillRect(0, 0, 48, 48);
        return s;
      };
      glow = sprite('255,255,255', 0.45);
      glowA = sprite('255,176,32', 0.5);
      glowR = sprite('255,61,110', 0.55);
    }
    function resize(w, h, dpr) {
      G.W = w;
      G.H = h;
      G.dpr = dpr;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      geoUpdate();
      buildBackdrop();
    }
    function edgeVignette(color, inner, outer) {
      const c = makeCanvas(G.W / 4, G.H / 4);
      const x = c.getContext('2d');
      const g = x.createRadialGradient(c.width / 2, c.height / 2, Math.min(c.width, c.height) * inner, c.width / 2, c.height / 2, Math.hypot(c.width, c.height) * outer);
      g.addColorStop(0, color + ',0)');
      g.addColorStop(1, color + ',0.95)');
      x.fillStyle = g;
      x.fillRect(0, 0, c.width, c.height);
      return c;
    }
    function buildBackdrop() {
      const { W, H } = G;
      const r = mulberry32(20261109);
      bloomA = makeCanvas(W / 4, H / 4);
      bloomB = makeCanvas(W / 9, H / 9);
      // Nebula: big soft clouds plus small bright knots, tiled vertically so the scroll never seams.
      neb = makeCanvas(W / 2, H * 0.8);
      const n = neb.getContext('2d');
      n.fillStyle = '#000';
      n.fillRect(0, 0, neb.width, neb.height);
      const cols = ['61,242,255', '70,96,255', '128,84,255', '28,74,220', '255,61,110'];
      const blob = (x, y, rad, c, a) => {
        for (const oy of [-neb.height, 0, neb.height]) {
          const g = n.createRadialGradient(x, y + oy, 0, x, y + oy, rad);
          g.addColorStop(0, `rgba(${c},${a})`);
          g.addColorStop(0.5, `rgba(${c},${a * 0.42})`);
          g.addColorStop(1, `rgba(${c},0)`);
          n.fillStyle = g;
          n.fillRect(x - rad, y + oy - rad, rad * 2, rad * 2);
        }
      };
      for (let i = 0; i < 16; i++) blob(r() * neb.width, r() * neb.height, 70 + r() * 130, cols[Math.floor(r() * 4)], 0.1 + r() * 0.1);
      for (let i = 0; i < 14; i++) {
        const x = r() * neb.width;
        const y = r() * neb.height;
        blob(x, y, 16 + r() * 34, cols[Math.floor(r() * cols.length)], 0.16 + r() * 0.14);
        blob(x + (r() - 0.5) * 30, y + (r() - 0.5) * 30, 8 + r() * 12, '255,255,255', 0.1);
      }
      vig = makeCanvas(W / 2, H / 2);
      const v = vig.getContext('2d');
      const vg = v.createRadialGradient(vig.width / 2, vig.height * 0.52, Math.min(vig.width, vig.height) * 0.3, vig.width / 2, vig.height * 0.52, Math.hypot(vig.width, vig.height) * 0.6);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,0.7)');
      v.fillStyle = vg;
      v.fillRect(0, 0, vig.width, vig.height);
      rvig = edgeVignette('rgba(255,40,80', 0.34, 0.5);
      fvig = edgeVignette('rgba(190,240,255', 0.3, 0.6);
      scan = makeCanvas(1, 3);
      const sc = scan.getContext('2d');
      sc.fillStyle = 'rgba(0,0,0,0.13)';
      sc.fillRect(0, 0, 1, 1);
      scanPat = ctx.createPattern(scan, 'repeat');
      // Stars: three parallax layers, a diagonal Milky Way band, and a few glinting beacons.
      G.stars = [];
      const count = Math.round((W * H) / 2300);
      for (let i = 0; i < count; i++) {
        const z = r();
        const layer = z < 0.58 ? 0 : z < 0.9 ? 1 : 2;
        const tint = r();
        G.stars.push({
          x: r() * W, y: r() * (H + 24), l: layer, s: layer === 0 ? 0.8 : layer === 1 ? 1.25 : 1.8,
          a: layer === 0 ? 0.4 + r() * 0.35 : layer === 1 ? 0.6 + r() * 0.35 : 0.85 + r() * 0.15,
          sp: 0.6 + r() * 2.2, ph: r() * 6.28, c: tint < 0.18 ? '#ffd9a0' : tint < 0.42 ? '#a8e4ff' : '#ffffff',
          glint: layer === 2 && r() < 0.3,
        });
      }
      for (let i = 0; i < 240; i++) {
        const x = r() * W;
        const y = (0.12 + 0.52 * (x / W)) * H + (r() + r() + r() - 1.5) * H * 0.09;
        G.stars.push({ x, y: ((y % (H + 24)) + H + 24) % (H + 24), l: 0, s: 0.7, a: 0.22 + r() * 0.4, sp: 0.8 + r() * 1.6, ph: r() * 6.28, c: r() < 0.3 ? '#bfe6ff' : '#ffffff', glint: false });
      }
      G.dust = [];
      for (let i = 0; i < 46; i++) G.dust.push({ x: r() * W, y: r() * (H + 40), v: 140 + r() * 240, a: 0.1 + r() * 0.24, len: 0.03 + r() * 0.03 });
      // City lights: clusters on the night side.
      G.cities = [];
      G.cityGlow = [];
      for (let i = 0; i < 24; i++) {
        const th = (r() - 0.5) * 1.3;
        const d = 8 + r() * (G.geo.rise - 12);
        const n2 = 6 + Math.floor(r() * 11);
        const warm = r() < 0.8;
        G.cityGlow.push({ th, d, a: 0.16 + r() * 0.2 });
        for (let j = 0; j < n2; j++) {
          G.cities.push({
            th: th + (r() + r() - 1) * 0.022, d: clamp(d + (r() + r() - 1) * 12, 5, G.geo.rise - 4), s: r() < 0.16 ? 2 : 1,
            a: 0.45 + r() * 0.55, sp: 0.8 + r() * 3, ph: r() * 6.28, warm: r() < 0.25 ? false : warm,
          });
        }
      }
    }

    function planetCy() { return G.geo.cy + (1 - ease(G.fx.intro)) * 150; }
    function limbAt(x, cy) {
      const g = G.geo;
      const dx = x - g.cx;
      return cy - Math.sqrt(Math.max(0, g.R * g.R - dx * dx));
    }
    function drawSpace(c, t) {
      const { W, H } = G;
      const g = c.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#02030a');
      g.addColorStop(0.45, '#040a1d');
      g.addColorStop(0.82, '#061234');
      g.addColorStop(1, '#0a1c4c');
      c.fillStyle = g;
      c.fillRect(0, 0, W, H);
      if (neb) {
        c.globalCompositeOperation = 'lighter';
        c.globalAlpha = 0.9;
        const nh = H * 1.6;
        const off = (G.scroll[0] * 0.5) % nh;
        c.drawImage(neb, 0, off - nh, W, nh);
        c.drawImage(neb, 0, off, W, nh);
        c.globalCompositeOperation = 'source-over';
        c.globalAlpha = 1;
      }
      const streak = (1 - ease(G.fx.intro)) * 46;
      for (const s of G.stars) {
        const y = (s.y + G.scroll[s.l]) % (H + 24) - 12;
        const tw = 0.6 + 0.4 * Math.sin(t * s.sp + s.ph);
        c.globalAlpha = s.a * tw;
        c.fillStyle = s.c;
        if (streak > 2 && s.l > 0) c.fillRect(s.x, y - streak * s.l * 0.5, s.s, s.s + streak * s.l * 0.5);
        else c.fillRect(s.x, y, s.s, s.s);
        if (s.glint) {
          c.globalCompositeOperation = 'lighter';
          c.globalAlpha = s.a * tw * 0.55;
          c.drawImage(glow, s.x - 7, y - 7, 14, 14);
          c.fillStyle = '#ffffff';
          c.globalAlpha = s.a * tw * 0.7;
          c.fillRect(s.x - 5, y + 0.4, 11, 0.8);
          c.fillRect(s.x + 0.4, y - 5, 0.8, 11);
          c.globalCompositeOperation = 'source-over';
        }
      }
      c.globalCompositeOperation = 'lighter';
      c.fillStyle = '#a8ecff';
      for (const d of G.dust) {
        const y = (d.y + G.scroll[2] * (d.v / 32)) % (H + 40) - 20;
        c.globalAlpha = d.a;
        c.fillRect(d.x, y, 1, d.len * d.v * (1 + streak * 0.06));
      }
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
      // A ringed moon, lit from the sunrise below: above the logo on the title, low over the limb in play.
      const play = G.mode !== 'title' && G.mode !== 'notebook';
      const m0 = G.moon || (G.moon = { x: 0, y: 0, s: 0, a: 0, k: play ? 1 : 0 });
      const mk = 0.05;
      const baseR = clamp(W * 0.105, 30, 72);
      // Keep the tilted ring 26px clear of the right edge: the anchor is derived from the ring's own extent.
      const ringX = (sc) => baseR * sc * 2.5;
      const target = (isPlay) => {
        const sc = isPlay ? 0.85 : 0.7;
        const y = isPlay ? H * 0.66 : Math.min(112, H * 0.13);
        return { x: Math.min(W * 0.86, W - 26 - ringX(sc)), y, s: sc, a: isPlay ? 1 : 0.9 };
      };
      // One 500ms eased move when the mode changes, so the moon never drifts under the player's eyes.
      m0.k += ((play ? 1 : 0) - m0.k) * Math.min(1, mk * 2.6);
      if (!m0.init) { const t0 = target(play); m0.x = t0.x; m0.y = t0.y; m0.s = t0.s; m0.a = t0.a; m0.init = true; }
      const tFrom = target(false);
      const tTo = target(true);
      const kk = m0.k * m0.k * (3 - 2 * m0.k);
      const tx0 = tFrom.x + (tTo.x - tFrom.x) * kk;
      const ty0 = tFrom.y + (tTo.y - tFrom.y) * kk;
      m0.x += (tx0 - m0.x) * mk;
      m0.y += (ty0 - m0.y) * mk;
      m0.s += ((tFrom.s + (tTo.s - tFrom.s) * kk) - m0.s) * mk;
      m0.a += ((tFrom.a + (tTo.a - tFrom.a) * kk) - m0.a) * mk;
      const mr = clamp(W * 0.105, 30, 72) * m0.s;
      const mx = m0.x + Math.sin(t * 0.05) * 4;
      const my = m0.y + Math.cos(t * 0.04) * 3;
      c.save();
      c.globalAlpha = m0.a;
      c.translate(mx, my);
      c.rotate(-0.3);
      c.strokeStyle = 'rgba(150,215,255,0.22)';
      c.lineWidth = mr * 0.17;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.05, mr * 0.5, 0, Math.PI, 6.283);
      c.stroke();
      c.restore();
      const mg = c.createRadialGradient(mx - mr * 0.5, my + mr * 0.55, mr * 0.1, mx, my, mr * 1.05);
      mg.addColorStop(0, '#31568c');
      mg.addColorStop(0.45, '#101f40');
      mg.addColorStop(1, '#050912');
      c.fillStyle = mg;
      c.beginPath();
      c.arc(mx, my, mr, 0, 6.283);
      c.fill();
      c.save();
      c.translate(mx, my);
      c.rotate(-0.3);
      c.strokeStyle = 'rgba(175,228,255,0.5)';
      c.lineWidth = mr * 0.17;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.05, mr * 0.5, 0, 0, Math.PI);
      c.stroke();
      c.strokeStyle = 'rgba(175,228,255,0.2)';
      c.lineWidth = mr * 0.05;
      c.beginPath();
      c.ellipse(0, 0, mr * 2.5, mr * 0.62, 0, 0, Math.PI);
      c.stroke();
      c.restore();
      // Sunrise behind the limb.
      const cy = planetCy();
      const sx = W * 0.27;
      const sy = limbAt(sx, cy);
      c.globalCompositeOperation = 'lighter';
      const sg = c.createRadialGradient(sx, sy, 0, sx, sy, 280);
      sg.addColorStop(0, 'rgba(215,251,255,0.9)');
      sg.addColorStop(0.05, 'rgba(150,238,255,0.55)');
      sg.addColorStop(0.22, 'rgba(61,160,255,0.2)');
      sg.addColorStop(1, 'rgba(30,80,255,0)');
      c.fillStyle = sg;
      c.fillRect(sx - 280, sy - 280, 560, 560);
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(sx, sy, 12, 0, 6.283);
      c.fill();
      c.globalCompositeOperation = 'source-over';
      // Shooting stars.
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const sh of G.shots) {
        const k = sh.life / sh.max;
        const a = Math.sin(k * Math.PI);
        const len = 0.11;
        const g2 = c.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * len, sh.y - sh.vy * len);
        g2.addColorStop(0, `rgba(220,250,255,${0.9 * a})`);
        g2.addColorStop(1, 'rgba(61,242,255,0)');
        c.strokeStyle = g2;
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(sh.x, sh.y);
        c.lineTo(sh.x - sh.vx * len, sh.y - sh.vy * len);
        c.stroke();
      }
      c.restore();
    }

    function drawPlanet(c, t) {
      const g = G.geo;
      const cx = g.cx;
      const cy = planetCy();
      const R = g.R;
      const halo = c.createRadialGradient(cx, cy, R - 4, cx, cy, R + 120);
      halo.addColorStop(0, 'rgba(61,242,255,0)');
      halo.addColorStop(0.035, 'rgba(120,240,255,0.62)');
      halo.addColorStop(0.1, 'rgba(61,200,255,0.34)');
      halo.addColorStop(0.34, 'rgba(40,120,255,0.15)');
      halo.addColorStop(1, 'rgba(20,60,200,0)');
      c.fillStyle = halo;
      c.beginPath();
      c.arc(cx, cy, R + 120, 0, 6.283);
      c.fill();
      const body = c.createLinearGradient(0, cy - R, 0, G.H);
      body.addColorStop(0, '#0a1a3a');
      body.addColorStop(0.3, '#050d20');
      body.addColorStop(1, '#02040a');
      c.fillStyle = body;
      c.beginPath();
      c.arc(cx, cy, R, 0, 6.283);
      c.fill();
      c.save();
      c.beginPath();
      c.arc(cx, cy, R, 0, 6.283);
      c.clip();
      c.strokeStyle = 'rgba(61,242,255,0.09)';
      c.lineWidth = 1;
      for (let d = 22; d < g.rise + 60; d += 22) {
        c.beginPath();
        c.arc(cx, cy, R - d, Math.PI * 1.2, Math.PI * 1.8);
        c.stroke();
      }
      c.globalCompositeOperation = 'lighter';
      for (const cg of G.cityGlow) {
        const th = cg.th + t * 0.0045;
        const rr2 = R - cg.d;
        const x = cx + rr2 * Math.sin(th);
        const y = cy - rr2 * Math.cos(th);
        if (y > G.H + 20) continue;
        c.globalAlpha = cg.a * (0.75 + 0.25 * Math.sin(t * 0.9 + cg.th * 40));
        c.drawImage(glowA, x - 18, y - 18, 36, 36);
      }
      c.globalCompositeOperation = 'source-over';
      for (const ct of G.cities) {
        const th = ct.th + t * 0.0045;
        const rr2 = R - ct.d;
        const x = cx + rr2 * Math.sin(th);
        const y = cy - rr2 * Math.cos(th);
        if (y > G.H + 2) continue;
        c.globalAlpha = ct.a * (0.5 + 0.5 * Math.sin(t * ct.sp + ct.ph));
        c.fillStyle = ct.warm ? '#ffb020' : '#bfe9ff';
        c.fillRect(x, y, ct.s, ct.s);
      }
      c.restore();
      c.globalAlpha = 1;
      c.lineCap = 'round';
      c.strokeStyle = 'rgba(61,242,255,0.36)';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, R + 2.5, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      c.strokeStyle = 'rgba(200,253,255,0.97)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(cx, cy, R, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      c.strokeStyle = 'rgba(61,242,255,0.1)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(cx, cy, R + 15, Math.PI * 1.15, Math.PI * 1.85);
      c.stroke();
      // The sun's streak and rays, in front of the limb.
      const sx = G.W * 0.27;
      const sy = limbAt(sx, cy);
      c.globalCompositeOperation = 'lighter';
      const st = c.createLinearGradient(sx - 340, 0, sx + 340, 0);
      st.addColorStop(0, 'rgba(160,240,255,0)');
      st.addColorStop(0.5, 'rgba(225,253,255,0.95)');
      st.addColorStop(1, 'rgba(160,240,255,0)');
      c.fillStyle = st;
      c.beginPath();
      c.ellipse(sx, sy, 340, 2.2, 0, 0, 6.283);
      c.fill();
      c.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + (i - 3) * 0.27 + Math.sin(t * 0.3 + i) * 0.035;
        const len = 120 + 70 * Math.sin(t * 0.6 + i * 1.7);
        const rg = c.createLinearGradient(sx, sy, sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        rg.addColorStop(0, 'rgba(190,245,255,0.2)');
        rg.addColorStop(1, 'rgba(190,245,255,0)');
        c.strokeStyle = rg;
        c.lineWidth = 9 + (i % 3) * 7;
        c.beginPath();
        c.moveTo(sx, sy);
        c.lineTo(sx + Math.cos(a) * len, sy + Math.sin(a) * len);
        c.stroke();
      }
      const core = c.createRadialGradient(sx, sy, 0, sx, sy, 46);
      core.addColorStop(0, 'rgba(255,255,255,0.95)');
      core.addColorStop(0.3, 'rgba(190,248,255,0.5)');
      core.addColorStop(1, 'rgba(120,220,255,0)');
      c.fillStyle = core;
      c.beginPath();
      c.arc(sx, sy, 46, 0, 6.283);
      c.fill();
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
    }

    function frontY() {
      let y = -1e9;
      for (const e of G.enemies) if (!e.dead && e.y + e.h / 2 > y) y = e.y + e.h / 2;
      return y;
    }
    function drawLane(c, t) {
      if (G.mode === 'title' || G.mode === 'notebook') return;
      const g = G.geo;
      const cy = planetCy();
      const danger = G.q && !G.q.resolved ? clamp(1 - (limbY(g.cx) - 8 - frontY()) / 220, 0, 1) : 0;
      c.save();
      c.setLineDash([5, 9]);
      c.lineDashOffset = -t * 14;
      c.strokeStyle = `rgba(255,61,110,${0.28 + danger * 0.6})`;
      c.lineWidth = 1 + danger;
      c.beginPath();
      c.arc(g.cx, cy, g.R + 9, Math.PI * 1.2, Math.PI * 1.8);
      c.stroke();
      c.restore();
    }

    // Top-down quadcopter: a pod, four arms and four rotor discs. Wider for phrases, widest for sentences.
    function drawDrone(c, x, y, e, col, t) {
      const pulse = 0.55 + 0.45 * Math.sin(t * 5 + e.ph);
      const w = e.type === 'sentence' ? 1.5 : e.type === 'phrase' ? 1.18 : 1;
      const ga = c.globalAlpha;
      c.save();
      c.translate(x, y);
      c.scale(w, 1);
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = ga * 0.4;
      c.drawImage(glow, -18, -10, 36, 20);
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = ga;
      c.lineWidth = 1.1;
      c.strokeStyle = col;
      c.fillStyle = 'rgba(5,11,24,0.95)';
      c.beginPath();
      for (const [ax, ay] of [[-11, -5.2], [11, -5.2], [-11, 5.2], [11, 5.2]]) { c.moveTo(0, 0); c.lineTo(ax, ay); }
      c.stroke();
      for (const [ax, ay] of [[-11, -5.2], [11, -5.2], [-11, 5.2], [11, 5.2]]) {
        c.beginPath();
        c.ellipse(ax, ay, 5.8, 2.3, 0, 0, 6.283);
        c.fill();
        c.stroke();
      }
      c.beginPath();
      c.ellipse(0, 0, 6.6, 4.3, 0, 0, 6.283);
      c.fill();
      c.stroke();
      c.globalAlpha = ga * pulse;
      c.fillStyle = '#ffffff';
      c.beginPath();
      c.arc(0, 0, 1.7, 0, 6.283);
      c.fill();
      c.restore();
    }
    // Target frame: corner brackets with side ticks, always outside the plate so it never covers a letter.
    function drawFrame(c, x, y, e, col) {
      const o = 8;
      const L = 12;
      const x0 = x - e.w / 2 - o;
      const x1 = x + e.w / 2 + o;
      const y0 = y - e.h / 2 - o;
      const y1 = y + e.h / 2 + o;
      c.save();
      c.strokeStyle = col;
      c.lineWidth = 2;
      c.lineCap = 'square';
      c.beginPath();
      c.moveTo(x0, y0 + L); c.lineTo(x0, y0); c.lineTo(x0 + L, y0);
      c.moveTo(x1 - L, y0); c.lineTo(x1, y0); c.lineTo(x1, y0 + L);
      c.moveTo(x1, y1 - L); c.lineTo(x1, y1); c.lineTo(x1 - L, y1);
      c.moveTo(x0 + L, y1); c.lineTo(x0, y1); c.lineTo(x0, y1 - L);
      c.moveTo(x, y0 - 4); c.lineTo(x, y0);
      c.moveTo(x, y1); c.lineTo(x, y1 + 4);
      c.moveTo(x0 - 4, y); c.lineTo(x0, y);
      c.moveTo(x1, y); c.lineTo(x1 + 4, y);
      c.stroke();
      c.restore();
    }

    function drawEnemy(c, e, t) {
      if (e.a <= 0) return;
      const hov = G.hover === e;
      const locked = G.lock && G.lock.e === e;
      const frozen = G.power.frozen > 0;
      const col = e.reveal ? MINT : frozen ? '#c8f6ff' : TYPE_COLOR[e.type];
      const k = e.a;
      const x = e.x + (e.kick ? Math.sin(t * 70) * e.kick * 5 : 0);
      const y = e.y;
      const x0 = x - e.w / 2;
      const y0 = y - e.h / 2;
      c.save();
      c.globalAlpha = k;
      if (k < 1) {
        c.translate(x, y);
        c.scale(1 + (1 - k) * 0.55, 1);
        c.translate(-x, -y);
      }
      c.globalAlpha = k;
      if (!e.reveal) {
        drawDrone(c, x, y0 - 18, e, col, t);
        c.strokeStyle = col;
        c.globalAlpha = k * 0.5;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(x, y0 - 9);
        c.lineTo(x, y0);
        c.stroke();
      }
      c.globalAlpha = k;
      const pg = c.createLinearGradient(0, y0, 0, y0 + e.h);
      if (frozen) { pg.addColorStop(0, 'rgba(84,150,210,0.62)'); pg.addColorStop(1, 'rgba(22,52,100,0.7)'); }
      else { pg.addColorStop(0, 'rgba(20,36,68,0.94)'); pg.addColorStop(1, 'rgba(4,9,20,0.94)'); }
      c.fillStyle = pg;
      rr(c, x0, y0, e.w, e.h, 7);
      c.fill();
      c.strokeStyle = col;
      c.globalAlpha = k * (hov || locked || e.reveal ? 1 : 0.78);
      c.lineWidth = e.reveal ? 2 : hov || locked ? 1.7 : 1.15;
      rr(c, x0 + 0.5, y0 + 0.5, e.w - 1, e.h - 1, 7);
      c.stroke();
      c.globalAlpha = k * 0.9;
      c.fillStyle = col;
      rr(c, x0 + 6, y0 + 7, 2.5, e.h - 14, 1.2);
      c.fill();
      c.globalAlpha = k;
      const size = parseFloat((e.font.match(/(\d+)px/) || [0, 15])[1]);
      const lh = size + 4;
      c.font = e.font;
      c.textBaseline = 'middle';
      const n = locked ? G.lock.n : -1;
      const tx = x + 3;
      e.lines.forEach((ln, li) => {
        const ty = y + (li - (e.lines.length - 1) / 2) * lh + 0.5;
        if (n < 0) {
          c.textAlign = 'center';
          c.fillStyle = hov ? '#ffffff' : '#e9f6ff';
          c.fillText(ln, tx, ty);
          return;
        }
        const tw = c.measureText(ln).width;
        let cx = tx - tw / 2;
        c.textAlign = 'left';
        for (let ci = 0; ci < ln.length; ci++) {
          const ch = ln[ci];
          const w = c.measureText(ch).width;
          let ki = -1;
          if (/[a-z0-9]/i.test(ch)) for (let j = 0; j < e.keyPos.length; j++) if (e.keyPos[j][0] === li && e.keyPos[j][1] === ci) { ki = j; break; }
          if (ki >= 0 && ki < n) c.fillStyle = MINT;
          else if (ki === n) { c.fillStyle = '#ffffff'; c.fillRect(cx, ty + size * 0.44, Math.max(2, w), 2); }
          else c.fillStyle = 'rgba(233,246,255,0.62)';
          c.fillText(ch, cx, ty);
          cx += w;
        }
      });
      if (k < 1) {
        c.globalAlpha = (1 - k) * 0.9;
        c.fillStyle = '#ffffff';
        c.fillRect(x - e.w / 2, y - 0.75, e.w, 1.5);
      }
      c.restore();
      if (locked) drawFrame(c, x, y, e, MINT);
      else if (hov && !G.lock) drawFrame(c, x, y, e, TYPE_COLOR[e.type]);
      if (e.reveal) {
        const label = tr('answer');
        c.save();
        c.font = `700 10px ${DISPLAY}`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        const tw = c.measureText(label).width + 12;
        const tx = x - tw / 2;
        const ty = y0 - 22;
        c.fillStyle = MINT;
        rr(c, tx, ty, tw, 15, 3);
        c.fill();
        c.fillStyle = '#04130c';
        c.fillText(label, x, ty + 8);
        c.restore();
      }
    }

    function drawAim(c, t) {
      if (G.mode !== 'playing' || !G.ptr.inside) return;
      const s = G.ship;
      if (s.show <= 0) return;
      const x = s.x;
      const y = s.y;
      c.save();
      c.setLineDash([3, 7]);
      c.lineDashOffset = -t * 46;
      c.strokeStyle = G.hover ? 'rgba(255,255,255,0.6)' : 'rgba(61,242,255,0.34)';
      c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(x + Math.sin(s.ang) * 40, y - Math.cos(s.ang) * 40);
      c.lineTo(G.ptr.x, G.ptr.y);
      c.stroke();
      c.restore();
    }

    function drawShip(c, t) {
      const s = G.ship;
      if (s.show <= 0) return;
      const k = ease(s.show);
      const x = s.x;
      const y = s.y + (1 - k) * 110 + s.recoil * 6;
      const hurt = s.hurt > 0.05;
      const line = hurt ? '#ff6a90' : '#5ff5ff';
      c.save();
      c.globalAlpha = k;
      c.translate(x, y);
      c.rotate(s.ang);
      // engine glow under the thrusters
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = k * 0.55;
      c.drawImage(hurt ? glowR : glow, -24, 12, 48, 48);
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = k;
      c.scale(1.5, 1.5);
      const fl = 0.72 + 0.28 * Math.sin(t * 61) + (1 - ease(G.fx.intro)) * 2.2;
      c.globalCompositeOperation = 'lighter';
      for (const ex of [-6, 6]) {
        const fg = c.createLinearGradient(0, 13, 0, 13 + 34 * fl);
        fg.addColorStop(0, 'rgba(230,255,255,1)');
        fg.addColorStop(0.3, 'rgba(61,242,255,0.7)');
        fg.addColorStop(1, 'rgba(61,242,255,0)');
        c.fillStyle = fg;
        c.beginPath();
        c.moveTo(ex - 3.8, 13);
        c.lineTo(ex, 13 + 34 * fl);
        c.lineTo(ex + 3.8, 13);
        c.closePath();
        c.fill();
      }
      c.globalCompositeOperation = 'source-over';
      c.lineJoin = 'round';
      c.beginPath();
      c.moveTo(0, -24); c.lineTo(5.5, -8); c.lineTo(21, 7); c.lineTo(21, 13); c.lineTo(8, 10); c.lineTo(5.5, 15);
      c.lineTo(-5.5, 15); c.lineTo(-8, 10); c.lineTo(-21, 13); c.lineTo(-21, 7); c.lineTo(-5.5, -8);
      c.closePath();
      const bg = c.createLinearGradient(0, -24, 0, 15);
      bg.addColorStop(0, '#12284a');
      bg.addColorStop(1, '#060d1c');
      c.fillStyle = bg;
      c.fill();
      c.strokeStyle = line;
      c.lineWidth = 1.5;
      c.stroke();
      c.strokeStyle = 'rgba(61,242,255,0.55)';
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(5.5, -8); c.lineTo(8, 10);
      c.moveTo(-5.5, -8); c.lineTo(-8, 10);
      c.moveTo(21, 7); c.lineTo(11, 3);
      c.moveTo(-21, 7); c.lineTo(-11, 3);
      c.stroke();
      c.fillStyle = '#ffb020';
      c.beginPath();
      c.moveTo(0, -15); c.lineTo(2.8, -5); c.lineTo(0, 1); c.lineTo(-2.8, -5);
      c.closePath();
      c.fill();
      const blink = Math.sin(t * 6) > 0.2 ? 1 : 0.25;
      c.globalAlpha = k * blink;
      c.fillStyle = '#ff3d6e';
      c.fillRect(-21, 8, 2, 2);
      c.fillStyle = '#6dffb0';
      c.fillRect(19, 8, 2, 2);
      c.restore();
    }

    function drawBolts(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const b of G.bolts) {
        const tx = b.x - b.dx * 56;
        const ty = b.y - b.dy * 56;
        const g = c.createLinearGradient(tx, ty, b.x, b.y);
        g.addColorStop(0, 'rgba(61,242,255,0)');
        g.addColorStop(1, 'rgba(61,242,255,0.95)');
        c.strokeStyle = g;
        c.lineWidth = 5;
        c.beginPath();
        c.moveTo(tx, ty);
        c.lineTo(b.x, b.y);
        c.stroke();
        c.strokeStyle = '#ffffff';
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(b.x - b.dx * 20, b.y - b.dy * 20);
        c.lineTo(b.x, b.y);
        c.stroke();
      }
      c.restore();
    }
    function drawParts(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (const p of G.parts) {
        const k = p.life / p.max;
        const a = 1 - k;
        if (p.kind === 'core') {
          c.globalAlpha = 1;
          c.fillStyle = '#ffffff';
          c.beginPath();
          c.arc(p.x, p.y, p.r * (1 - k * 0.5), 0, 6.283);
          c.fill();
        } else if (p.kind === 'flash') {
          const rad = p.r * (0.5 + k * 0.6);
          const g = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          g.addColorStop(0, p.col);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          c.globalAlpha = a * a * 0.9;
          c.fillStyle = g;
          c.beginPath();
          c.arc(p.x, p.y, rad, 0, 6.283);
          c.fill();
        } else if (p.kind === 'spark') {
          c.globalAlpha = a;
          c.fillStyle = p.col;
          const s = p.s * (0.6 + a * 0.6);
          c.fillRect(p.x - s / 2, p.y - s / 2, s, s);
        } else if (p.kind === 'ember') {
          c.globalAlpha = a * 0.5;
          c.drawImage(glow, p.x - 7, p.y - 7, 14, 14);
          c.globalAlpha = a;
          c.fillStyle = '#ffffff';
          c.fillRect(p.x - 1, p.y - 1, 2, 2);
        } else {
          c.globalAlpha = a;
          c.strokeStyle = p.col;
          c.lineWidth = 1.3;
          const dx = Math.cos(p.rot) * p.len * 0.5;
          const dy = Math.sin(p.rot) * p.len * 0.5;
          c.beginPath();
          c.moveTo(p.x - dx, p.y - dy);
          c.lineTo(p.x + dx, p.y + dy);
          c.stroke();
        }
      }
      c.restore();
    }
    function drawRays(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      c.lineCap = 'round';
      for (const r of G.rays) {
        const k = r.life / r.dur;
        const e = 1 - Math.pow(1 - k, 2);
        c.globalAlpha = (1 - k) * 0.75;
        c.strokeStyle = r.col;
        for (let i = 0; i < r.n; i++) {
          const a = r.rot + (i / r.n) * 6.283;
          const r0 = r.r0 + (r.r1 - r.r0) * e * 0.45;
          const r1 = r.r0 + (r.r1 - r.r0) * e * (0.7 + 0.3 * ((i * 7) % 5) / 4);
          c.lineWidth = 2.2 * (1 - k) + 0.4;
          c.beginPath();
          c.moveTo(r.x + Math.cos(a) * r0, r.y + Math.sin(a) * r0);
          c.lineTo(r.x + Math.cos(a) * r1, r.y + Math.sin(a) * r1);
          c.stroke();
        }
      }
      c.restore();
    }
    function drawRings(c) {
      c.save();
      c.globalCompositeOperation = 'lighter';
      for (const r of G.rings) {
        if (r.life < 0) continue;
        const k = r.life / r.dur;
        c.globalAlpha = (1 - k) * 0.9;
        c.strokeStyle = r.col;
        c.lineWidth = Math.max(0.4, r.w * (1 - k));
        c.beginPath();
        c.arc(r.x, r.y, r.r + (r.max - r.r) * (1 - Math.pow(1 - k, 3)), 0, 6.283);
        c.stroke();
      }
      c.restore();
    }
    function drawGlyphs(c) {
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      for (const g of G.glyphs) {
        const k = g.life / g.max;
        c.globalAlpha = (1 - k) * (g.a === undefined ? 0.95 : g.a);
        c.fillStyle = g.col;
        c.font = g.font;
        c.save();
        c.translate(g.x, g.y);
        c.rotate(g.rot);
        c.fillText(g.ch, 0, 0);
        c.restore();
      }
      c.restore();
    }
    function drawPops(c) {
      c.save();
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineJoin = 'round';
      for (const p of G.pops) {
        const k = p.life / p.max;
        c.globalAlpha = k < 0.12 ? k / 0.12 : 1 - Math.pow((k - 0.12) / 0.88, 2);
        c.font = `700 ${p.size}px ${DISPLAY}`;
        const s = 1 + (1 - Math.min(1, k * 6)) * 0.5;
        c.save();
        c.translate(p.x, p.y);
        c.scale(s, s);
        if (p.pill) {
          const tw = c.measureText(p.text).width + 16;
          c.fillStyle = 'rgba(11,18,32,0.92)';
          rr(c, -tw / 2, -11, tw, 22, 5);
          c.fill();
          c.strokeStyle = p.col;
          c.lineWidth = 1;
          rr(c, -tw / 2, -11, tw, 22, 5);
          c.stroke();
          c.fillStyle = p.col;
          c.fillText(p.text, 0, 0.5);
        } else {
          c.strokeStyle = 'rgba(2,5,12,0.9)';
          c.lineWidth = 4;
          c.strokeText(p.text, 0, 0);
          c.fillStyle = p.col;
          c.fillText(p.text, 0, 0);
        }
        c.restore();
      }
      c.restore();
    }
    function drawReticle(c, t) {
      if (G.mode !== 'playing' || !G.ptr.inside) return;
      const { x, y } = G.ptr;
      const hov = !!G.hover;
      // Over a plate the frame takes over; the pointer keeps only a centre dot so it never covers a letter.
      if (!hov) {
        const near = G.enemies.reduce((best, e) => {
          const d = Math.hypot(e.x - x, e.y - y);
          return d < best.d ? { d, e } : best;
        }, { d: 1e9, e: null });
        const tinted = near.e && near.d < 190;
        c.save();
        c.translate(x, y);
        c.rotate(t * 0.9);
        c.strokeStyle = tinted ? TYPE_COLOR[near.e.type] : 'rgba(206,228,255,0.62)';
        c.lineWidth = 1.2;
        c.globalAlpha = tinted ? 0.9 : 0.55;
        c.beginPath();
        c.arc(0, 0, 9, 0, 6.283);
        c.stroke();
        c.beginPath();
        for (let i = 0; i < 4; i++) {
          const a = i * 1.5708 + 0.7854;
          c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12);
          c.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
        }
        c.stroke();
        c.restore();
      }
      c.fillStyle = '#ffffff';
      c.fillRect(x - 1, y - 1, 2, 2);
    }

    function render() {
      if (!ctx || !G.W) return;
      const { W, H, dpr, t } = G;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
      drawSpace(ctx, t);
      const tr = G.fx.trauma * G.fx.trauma * (REDUCED ? 4 : 13);
      ctx.save();
      if (tr > 0.05) ctx.translate((Math.random() - 0.5) * tr, (Math.random() - 0.5) * tr);
      drawPlanet(ctx, t);
      drawLane(ctx, t);
      drawAim(ctx, t);
      for (const e of G.enemies) drawEnemy(ctx, e, t);
      drawShip(ctx, t);
      drawBolts(ctx);
      drawParts(ctx);
      drawRays(ctx);
      drawRings(ctx);
      drawGlyphs(ctx);
      ctx.restore();
      if (G.sweep) {
        const sk = G.sweep.life / G.sweep.dur;
        const y0 = G.geo.hud + 6;
        const sy = y0 + (limbY(W / 2) - y0) * sk;
        const sg = ctx.createLinearGradient(0, sy - 80, 0, sy);
        sg.addColorStop(0, 'rgba(61,242,255,0)');
        sg.addColorStop(1, 'rgba(61,242,255,0.32)');
        ctx.fillStyle = sg;
        ctx.fillRect(0, sy - 80, W, 80);
        ctx.fillStyle = '#d6fcff';
        ctx.fillRect(0, sy - 1, W, 2);
      }
      // Bloom: two cheap down-sampled copies added back on top.
      const a = bloomA.getContext('2d');
      const b = bloomB.getContext('2d');
      a.globalCompositeOperation = 'copy';
      a.drawImage(cv, 0, 0, bloomA.width, bloomA.height);
      b.globalCompositeOperation = 'copy';
      b.drawImage(bloomA, 0, 0, bloomB.width, bloomB.height);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'lighter';
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.globalAlpha = 0.3;
      ctx.drawImage(bloomA, 0, 0, cv.width, cv.height);
      ctx.globalAlpha = 0.26;
      ctx.drawImage(bloomB, 0, 0, cv.width, cv.height);
      ctx.restore();
      // Chromatic fringe on kills: the bloom buffers are tinted red and cyan and slid apart.
      // It reuses the quarter-resolution copies, so it costs two small fills and two upscales.
      if (G.fx.ab > 0.03 && !REDUCED) {
        const d = 2 + 4 * G.fx.ab;
        a.globalCompositeOperation = 'multiply';
        a.fillStyle = '#ff0000';
        a.fillRect(0, 0, bloomA.width, bloomA.height);
        b.globalCompositeOperation = 'multiply';
        b.fillStyle = '#00ffff';
        b.fillRect(0, 0, bloomB.width, bloomB.height);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.imageSmoothingEnabled = true;
        ctx.globalAlpha = Math.min(1, G.fx.ab * 1.1);
        ctx.drawImage(bloomA, -d, 0, W, H);
        ctx.drawImage(bloomB, d, 0, W, H);
        ctx.restore();
      }
      drawPops(ctx);
      ctx.drawImage(vig, 0, 0, W, H);
      if (G.power.frozen > 0) {
        ctx.globalAlpha = Math.min(1, G.power.frozen * 2) * 0.8;
        ctx.drawImage(fvig, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      if (G.fx.red > 0.01) {
        ctx.globalAlpha = Math.min(1, G.fx.red) * 0.26;
        ctx.drawImage(rvig, 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
      if (G.fx.white > 0.01) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = `rgba(170,244,255,${G.fx.white * 0.4})`;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'source-over';
      }
      if (scanPat) {
        ctx.fillStyle = scanPat;
        ctx.fillRect(0, 0, W, H);
      }
      drawReticle(ctx, t);
    }

// ───── 60-ui.js ─────
    // ───── UI: styles and React components ─────
    const CSS = `
.lx-root {
  --void: #03050b; --cyan: #3df2ff; --amber: #ffb020; --magenta: #ff3d6e; --mint: #6dffb0; --ink: #e9f6ff; --dim: #8296b8;
  --line: rgba(61,242,255,.26); --glass: rgba(5,11,24,.76);
  --display: Bahnschrift, "DIN Alternate", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", "Segoe UI", sans-serif;
  --mono: "Cascadia Mono", "Cascadia Code", Consolas, "SF Mono", Menlo, "DejaVu Sans Mono", monospace;
  --ui: "Segoe UI Variable Text", "Segoe UI", "PingFang SC", "Microsoft YaHei UI", "Noto Sans SC", system-ui, sans-serif;
  position: relative; width: 100%; height: 100%; min-height: 480px; overflow: hidden; background: var(--void); color: var(--ink);
  font: 13px/1.4 var(--ui); user-select: none; -webkit-user-select: none; isolation: isolate; outline: none; contain: layout paint style; container-type: inline-size;
}
.lx-root *, .lx-root *::before, .lx-root *::after { box-sizing: border-box; }
:where(.lx-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.lx-root) button:focus-visible { outline: 1.5px solid var(--cyan); outline-offset: 2px; }
.lx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }
.lx-playing .lx-canvas { cursor: none; }
.lx-key { display: inline-block; min-width: 20px; padding: 2px 6px; margin: 0 2px; font: 700 11px/1.2 var(--mono); color: #e8f6ff; text-align: center; background: rgba(8,16,32,.72); border: 1px solid #2c3e58; border-radius: 3px; }

.lx-hud { position: absolute; left: 0; right: 0; top: 0; padding: 10px 12px 20px; z-index: 2; pointer-events: none;
  background: linear-gradient(180deg, rgba(3,5,11,.9) 0%, rgba(3,5,11,.6) 64%, rgba(3,5,11,0) 100%); }
.lx-top { display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 8px; max-width: 560px; margin: 0 auto; }
.lx-k { font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); }
.lx-score { margin-top: 5px; font: 700 27px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--amber); text-shadow: 0 0 16px rgba(255,176,32,.5); transform-origin: left center; animation: lx-tick .22s ease-out; }
.lx-combo { display: inline-block; margin-top: 6px; font: 700 10.5px/1 var(--display); letter-spacing: .2em; color: var(--cyan); }
.lx-combo.on { padding: 3px 7px 3px 8px; color: #06121c; background: var(--cyan); box-shadow: 0 0 10px rgba(61,242,255,.5); }
.lx-wave { text-align: center; }
.lx-wave-v { margin-top: 5px; font: 700 16px/1 var(--display); letter-spacing: .22em; padding-left: .22em; color: var(--cyan); text-shadow: 0 0 12px rgba(61,242,255,.5); }
.lx-wave-bar { margin: 7px auto 0; display: flex; gap: 4px; justify-content: center; }
.lx-wave-bar i { width: 12px; height: 3px; background: rgba(53,224,255,.25); transform: skewX(-24deg); }
.lx-wave-bar i.on { background: #35e0ff; box-shadow: 0 0 6px #35e0ff; }
.lx-right { display: flex; flex-direction: column; align-items: flex-end; }
.lx-shield { display: flex; gap: 3px; margin-top: 6px; animation: lx-shake .35s; }
.lx-shield i { width: 15px; height: 9px; clip-path: polygon(5px 0, 100% 0, calc(100% - 5px) 100%, 0 100%); border: 0 !important; background: rgba(61,242,255,.16); transition: background .2s, box-shadow .2s; }
.lx-shield i.on { background: var(--cyan); box-shadow: 0 0 9px rgba(61,242,255,.75); }
.lx-btns { display: flex; gap: 6px; margin-top: 9px; }
.lx-ib { pointer-events: auto; width: 32px; height: 32px; display: grid; place-items: center; border: 1.5px solid var(--line) !important; background: var(--glass) !important; color: #a9bbd2 !important; transition: color .15s, border-color .15s; }
.lx-ib:hover { color: #fff !important; border-color: var(--cyan) !important; }
.lx-ib svg { width: 16px; height: 16px; }

.lx-prompt { position: relative; display: flex; flex-direction: column; justify-content: center; margin: 10px auto 0; max-width: 560px; min-height: 94px; padding: 10px 18px 12px 16px; background: linear-gradient(180deg, rgba(9,20,42,.92), rgba(4,10,22,.84)); border: 1px solid rgba(61,242,255,.36); box-shadow: inset 0 1px 0 rgba(255,255,255,.06), 0 12px 28px rgba(0,0,0,.4); clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%); animation: lx-prompt .34s cubic-bezier(.2,.9,.2,1); }
.lx-prompt::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: linear-gradient(180deg, var(--pc, var(--cyan)), transparent); }
.lx-tags { display: flex; align-items: center; gap: 6px; }
.lx-tag { font: 700 9.5px/1 var(--display); letter-spacing: .18em; padding: 3px 6px 3px 7px; color: var(--pc, var(--cyan)); border: 1px solid currentColor; }
.lx-tag.q { color: #a9bbd2; border-color: rgba(169,187,210,.6); }
.lx-tag.drill { color: var(--magenta); border-color: var(--magenta); }
.lx-target-k { margin-left: auto; font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: #7f93ac; transition: color .15s; }
.lx-target-k.typing { color: var(--cyan); }
.lx-target-k.hit { color: var(--mint); }
.lx-target-k.wrong { color: var(--magenta); }
.lx-typed { display: inline-block; max-width: 46%; margin-left: 8px; font: 700 11px/1 var(--mono); letter-spacing: 0; color: #fff; vertical-align: bottom; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.lx-zh { margin-top: 8px; font-size: 21px; line-height: 1.32; font-weight: 600; color: #fff; letter-spacing: .02em; text-shadow: 0 0 20px rgba(61,242,255,.3); padding-right: 50px; }
.lx-sub { margin-top: 4px; font: 500 13px/1.25 var(--mono); color: #b4c6dc; }
.lx-lock { position: absolute; right: 16px; top: 50%; width: 38px; height: 38px; margin-top: -19px; color: var(--pc, var(--cyan)); opacity: .7; animation: lx-spin 10s linear infinite; transition: color .15s; }
.lx-lock.typing { color: var(--cyan); }
.lx-lock.hit { color: var(--mint); }
.lx-lock.wrong { color: var(--magenta); }
.lx-lock svg { width: 100%; height: 100%; display: block; }
@container (max-width: 430px) { .lx-lock { width: 30px; height: 30px; margin-top: -15px; right: 12px; } .lx-zh { padding-right: 40px; } }
.lx-hint { margin: 9px auto 0; width: fit-content; max-width: 560px; padding: 5px 12px; font-size: 11.5px; letter-spacing: .06em; color: #a8bcd4; background: rgba(5,11,24,.82); border: 1px solid rgba(130,150,184,.42); animation: lx-rise .4s both; }

.lx-powers { position: absolute; left: clamp(12px, 3.7cqw, 24px); right: clamp(12px, 3.7cqw, 24px); bottom: clamp(12px, 3.7cqw, 24px); display: flex; justify-content: space-between; align-items: flex-end; z-index: 2; pointer-events: none; }
.lx-pw { pointer-events: auto; width: clamp(64px, 14.8cqw, 96px); padding: clamp(7px, 1.5cqw, 11px) 6px clamp(6px, 1.3cqw, 10px); display: flex; flex-direction: column; align-items: center; gap: clamp(4px, .9cqw, 7px); background: var(--glass); border: 1px solid rgba(130,150,184,.3); color: #a9bbd2; clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%); transition: border-color .2s, color .2s; }
.lx-pw.ready { color: #fff; border-color: var(--c); animation: lx-ready 1.1s ease-in-out infinite; }
.lx-ring { position: relative; width: 56%; aspect-ratio: 1; border-radius: 26%; background: conic-gradient(var(--c) calc(var(--p) * 1%), rgba(255,255,255,.1) 0); display: grid; place-items: center; }
.lx-ring::after { content: ''; position: absolute; inset: 2px; border-radius: 24%; background: #060c1a; }
.lx-ring svg { position: relative; z-index: 1; width: 46%; height: 46%; }
.lx-pw-t { display: flex; flex-direction: column; gap: 5px; align-items: center; }
.lx-pw-n { font: 700 clamp(9.5px, 1.7cqw, 12px)/1 var(--display); letter-spacing: .14em; padding-left: .14em; }
.lx-pw .lx-key { font-size: clamp(9px, 1.5cqw, 11px); }
.lx-pw-row { display: flex; align-items: center; justify-content: center; gap: 5px; }
.lx-pw-ready { font: 700 clamp(9px, 1.5cqw, 11px)/1.2 var(--display); letter-spacing: .1em; color: var(--c); }

.lx-toast { position: absolute; left: 50%; top: 74%; transform: translate(-50%, -50%); z-index: 3; pointer-events: none; text-align: center; width: min(480px, calc(100% - 36px)); padding: 12px 18px 13px; --tc: rgba(109,255,176,.42); --tcs: var(--mint); background: rgba(11,18,32,.93); backdrop-filter: blur(8px); border: 1px solid var(--tc); border-top: 2px solid var(--tcs); clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%); animation: lx-toast .9s both; }
.lx-toast.wrong { --tc: rgba(255,61,110,.5); --tcs: var(--magenta); animation-duration: 1.6s; }
.lx-toast.breach { --tc: rgba(255,176,32,.5); --tcs: var(--amber); animation-duration: 1.5s; }
.lx-toast.info { --tc: rgba(61,242,255,.42); --tcs: var(--cyan); width: 200px; height: 40px; padding: 0; display: flex; align-items: center; justify-content: center; gap: 9px; background: #060d1d; border-color: var(--tc); }
.lx-toast-tag { display: inline-block; font: 700 9.5px/1 var(--display); letter-spacing: .3em; padding: 3px 7px 3px 10px; color: var(--tcs); border: 1px solid currentColor; }
.lx-toast-en { margin-top: 8px; font: 700 20px/1.2 var(--mono); color: var(--tcs); text-shadow: 0 0 16px var(--tc); overflow-wrap: anywhere; }
.lx-toast.long .lx-toast-en { font-size: 14.5px; line-height: 1.3; }
.lx-toast-zh { margin-top: 5px; font-size: 14px; color: var(--ink); }
.lx-toast-sub { margin-top: 5px; font: 500 11.5px/1.25 var(--mono); color: #b4c6dc; }
.lx-toast.wrong .lx-toast-en { text-decoration: line-through; text-decoration-thickness: 1.5px; }
.lx-toast-right { margin-top: 7px; font: 700 13px/1.2 var(--mono); color: var(--mint); }
.lx-toast-ic { width: 18px; height: 18px; flex: none; color: var(--cyan); }
.lx-toast-ic svg { width: 100%; height: 100%; display: block; }
.lx-toast.info .lx-toast-en { margin-top: 0; font: 700 15px/1 var(--display); letter-spacing: .2em; color: var(--cyan); text-shadow: none; }

.lx-banner { position: absolute; left: 0; right: 0; top: 44%; z-index: 3; pointer-events: none; text-align: center; animation: lx-banner 1.7s both; }
.lx-banner span { display: inline-block; padding: 11px 30px 11px 39px; font: 700 26px/1 var(--display); letter-spacing: .34em; color: #fff; text-shadow: 0 0 18px rgba(61,242,255,.8); background: linear-gradient(90deg, rgba(61,242,255,0), rgba(61,242,255,.2) 34%, rgba(61,242,255,.2) 66%, rgba(61,242,255,0)); border-top: 1px solid rgba(61,242,255,.7); border-bottom: 1px solid rgba(61,242,255,.7); }

.lx-overlay { position: absolute; inset: 0; z-index: 4; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 18px 16px; overflow: auto; background: linear-gradient(180deg, rgba(3,5,11,.5) 0%, rgba(3,5,11,.68) 24%, rgba(3,5,11,.68) 72%, rgba(3,5,11,0) 100%); animation: lx-fade .3s both; }
.lx-overlay.dim { background: rgba(3,5,11,.74); backdrop-filter: blur(3px); }
.lx-kicker { font: 600 10px/1 var(--display); letter-spacing: .36em; padding-left: .36em; color: var(--cyan); text-shadow: 0 0 12px rgba(61,242,255,.6); animation: lx-rise .5s .04s both; }
.lx-logo { margin-top: 14px; font: 700 italic clamp(34px, 13.5vw, 78px)/.84 var(--display); font: 700 italic clamp(40px, 12.2cqw, 72px)/.84 var(--display); letter-spacing: -.01em; color: #fff; text-shadow: 0 0 26px rgba(61,242,255,.6), 0 0 3px #fff; white-space: nowrap; animation: lx-rise .55s .1s both; }
.lx-logo b { color: var(--cyan); text-shadow: 0 0 26px rgba(61,242,255,.8); font-weight: 700; padding: 0 .03em; }
.lx-logo-cn { margin-top: 13px; font: 800 20px/1 var(--ui); letter-spacing: .62em; margin-right: -.62em; color: var(--ink); animation: lx-rise .55s .16s both; }
.lx-tagline { margin-top: 9px; font-size: 13px; letter-spacing: .06em; color: #c3d2e4; text-shadow: 0 0 10px rgba(3,5,11,.95), 0 0 22px rgba(3,5,11,.85); animation: lx-rise .55s .22s both; }
.lx-decks { margin-top: 28px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; width: min(100%, 400px); max-width: calc(100% - 16px); animation: lx-rise .55s .28s both; }
.lx-deck { position: relative; padding: 11px 6px 10px; text-align: center; background: var(--glass) !important; border: 1px solid rgba(130,150,184,.26) !important; clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%); transition: background .15s, border-color .15s; }
.lx-deck:hover { border-color: rgba(61,242,255,.6) !important; }
.lx-deck.on { background: linear-gradient(180deg, rgba(61,242,255,.12), rgba(6,14,30,.9)) !important; border-color: var(--cyan) !important; box-shadow: inset 0 0 18px rgba(61,242,255,.14); }
.lx-deck-t { display: block; font: 700 16px/1 var(--display); letter-spacing: .08em; color: #fff; }
.lx-deck-s { display: block; margin-top: 5px; font-size: 12px; letter-spacing: .02em; color: #a8bcd4; }
.lx-deck.on .lx-deck-s { color: var(--cyan); }
.lx-types { margin-top: 10px; display: flex; gap: 8px; animation: lx-rise .55s .34s both; }
.lx-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; font-size: 12px; letter-spacing: .08em; color: rgba(61,242,255,.85) !important; border: 1px solid rgba(61,242,255,.4) !important; background: rgba(5,11,24,.5) !important; transition: all .15s; }
.lx-chip.on { color: var(--cyan) !important; font-weight: 600; background: rgba(61,242,255,.18) !important; border-color: var(--cyan) !important; box-shadow: inset 0 0 12px rgba(61,242,255,.16); }
.lx-chip svg { width: 11px; height: 11px; }
.lx-start { margin-top: 20px; position: relative; padding: 14px 40px 14px 46px; font: 700 17px/1 var(--display) !important; letter-spacing: .3em; color: #03121a !important; background: linear-gradient(180deg, #b6fbff, #3df2ff 55%, #17c3dc) !important; clip-path: polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%); filter: drop-shadow(0 0 14px rgba(61,242,255,.65)); animation: lx-rise .55s .4s both, lx-pulse 1.9s ease-in-out 1s infinite; }
.lx-start small { display: block; margin-top: 6px; font: 700 11px/1 var(--display); letter-spacing: .22em; color: rgba(6,34,48,.9); }
.lx-meta { margin-top: 20px; display: flex; gap: 22px; align-items: center; animation: lx-rise .55s .46s both; }
.lx-stat { text-align: center; }
.lx-stat b { display: block; font: 700 17px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--ink); }
.lx-stat span { display: block; margin-top: 5px; font: 600 9.5px/1 var(--display); letter-spacing: .2em; color: var(--dim); }
.lx-stat.m b { color: #fff; text-shadow: 0 0 12px rgba(61,242,255,.55); }
.lx-stat.m:hover span { color: var(--cyan); }
.lx-toggles { margin-top: 16px; display: flex; gap: 6px; animation: lx-rise .55s .52s both; }
.lx-tg { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; font: 600 10.5px/1 var(--display); letter-spacing: .1em; color: var(--cyan) !important; border: 1px solid rgba(61,242,255,.75) !important; transition: all .15s; }
.lx-tg.off { color: #93a8c0 !important; border-color: rgba(61,242,255,.45) !important; }
.lx-tg-ic { position: relative; display: inline-flex; width: 13px; height: 13px; }
.lx-tg-ic svg { width: 13px; height: 13px; }
.lx-tg-ic.off::after { content: ''; position: absolute; left: -2px; right: -2px; top: 50%; height: 1.5px; margin-top: -.75px; background: #93a8c0; transform: rotate(-45deg); }
.lx-howto { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; row-gap: 7px; margin-top: 14px; font-size: 12px; letter-spacing: .04em; color: #a8bcd4; animation: lx-rise .55s .58s both; }
.lx-howto > span { padding: 0 11px; border-left: 1px solid rgba(130,150,184,.32); white-space: nowrap; }
.lx-howto > span:nth-child(6n+1) { border-left: 0; }
@container (max-width: 620px) { .lx-howto { display: grid; grid-template-columns: repeat(3, auto); justify-content: center; justify-items: center; } .lx-howto > span:nth-child(6n+1) { border-left: 1px solid rgba(130,150,184,.32); } .lx-howto > span:nth-child(3n+1) { border-left: 0; } }

.lx-panel { position: relative; width: min(100%, 400px); padding: 18px 18px 16px; background: linear-gradient(180deg, rgba(9,20,42,.95), rgba(4,9,20,.95)); border: 1px solid rgba(61,242,255,.46); box-shadow: 0 30px 70px rgba(0,0,0,.65), inset 0 1px 0 rgba(255,255,255,.06); clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px)); animation: lx-panel .35s cubic-bezier(.2,.9,.2,1) both; }
.lx-panel > * { max-width: 100%; }
.lx-panel h2 { margin: 0; font: 700 21px/1 var(--display); letter-spacing: .26em; color: #fff; text-shadow: 0 0 16px rgba(61,242,255,.5); }
.lx-panel h2.bad { color: var(--magenta); text-shadow: 0 0 16px rgba(255,61,110,.5); }
.lx-panel h2.good { color: var(--mint); text-shadow: 0 0 16px rgba(109,255,176,.5); }
.lx-rule { height: 1px; margin-top: 13px; background: linear-gradient(90deg, var(--rc, var(--cyan)), transparent); }
.lx-sub2 { margin-top: 9px; font-size: 11.5px; color: #a8bcd4; }
.lx-btns2 { margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap; }
.lx-btn { flex: 1 1 auto; padding: 11px 14px; font: 700 12px/1 var(--display) !important; letter-spacing: .2em; color: var(--ink) !important; border: 1px solid rgba(130,150,184,.34) !important; background: rgba(8,16,32,.7) !important; clip-path: polygon(0 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%); transition: all .15s; }
.lx-btn:hover { border-color: var(--cyan) !important; color: #fff !important; }
.lx-btn.pri { color: #03121a !important; background: linear-gradient(180deg, #b6fbff, #3df2ff 55%, #17c3dc) !important; border-color: transparent !important; }
.lx-btn.warn { color: var(--magenta) !important; border-color: rgba(255,61,110,.5) !important; }
.lx-panel .lx-toggles { margin-top: 14px; animation: none; }
.lx-res-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-top: 14px; }
.lx-rank { position: relative; flex: none; width: 96px; height: 96px; display: grid; place-items: center; animation: lx-rank .6s .15s both; }
.lx-rank svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.lx-rank .trk { fill: rgba(6,13,29,.72); stroke: rgba(130,150,184,.26); stroke-width: 1.5; }
.lx-rank .tick { fill: none; stroke: rgba(130,150,184,.42); stroke-width: 4; stroke-dasharray: 1.2 7.5; }
.lx-rank .arc { fill: none; stroke: var(--rc); stroke-width: 3.5; stroke-linecap: round; filter: drop-shadow(0 0 5px var(--rc)); }
.lx-rank b { position: relative; font: 700 italic 46px/.8 var(--display); color: var(--rt, var(--rc)); text-shadow: 0 0 20px rgba(2,6,14,.9); }
.lx-res-k { font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); }
.lx-res-score { margin-top: 6px; font: 700 38px/1 var(--display); font-variant-numeric: tabular-nums; color: var(--amber); text-shadow: 0 0 20px rgba(255,176,32,.55); }
.lx-newbest { display: inline-block; margin-top: 9px; padding: 4px 8px; font: 700 12px/1 var(--display); letter-spacing: .14em; color: #0b1220; background: #ffb020; }
.lx-grid { margin-top: 16px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.lx-cell { padding: 8px 4px 7px; text-align: center; background: rgba(61,242,255,.05); border: 1px solid rgba(61,242,255,.14); }
.lx-cell b { display: block; font: 700 16px/1 var(--display); font-variant-numeric: tabular-nums; color: #fff; }
.lx-cell span { display: block; margin-top: 5px; font: 600 8.5px/1 var(--display); letter-spacing: .14em; color: var(--dim); }
.lx-missed { margin-top: 12px; max-height: 170px; overflow: auto; border-top: 1px solid rgba(61,242,255,.14); scrollbar-width: thin; scrollbar-color: rgba(61,242,255,.3) transparent; }
.lx-missed-h { position: sticky; top: 0; padding: 9px 0 7px; font: 600 9.5px/1 var(--display); letter-spacing: .24em; color: var(--dim); background: #060d1d; }
.lx-row { display: grid; grid-template-columns: 58% 42%; gap: 10px; align-items: baseline; padding: 6px 0; border-bottom: 1px dashed rgba(130,150,184,.14); }
.lx-row.np { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) auto; align-items: center; }
.lx-row b { font: 700 12.5px/1.3 var(--mono); color: var(--magenta); overflow-wrap: anywhere; }
.lx-row span { font-size: 11.5px; color: var(--ink); text-align: right; text-wrap: balance; }
.lx-pips { display: inline-flex; align-items: center; gap: 4px; }
.lx-pips em { margin-right: 2px; font: 700 10px/1 var(--mono); font-style: normal; color: var(--dim); }
.lx-pips i { width: 9px; height: 9px; border-radius: 50%; border: 1px solid rgba(109,255,176,.75); }
.lx-pips i.on { background: var(--mint); box-shadow: 0 0 6px rgba(109,255,176,.6); }
.lx-empty { padding: 14px 0 6px; font-size: 12px; color: var(--mint); }
@container (max-width: 430px) { .lx-btns2 { flex-direction: column; } .lx-btn { flex: none; } .lx-row, .lx-row.np { grid-template-columns: 1fr auto; gap: 2px 10px; } .lx-row b { grid-column: 1 / -1; } .lx-row span { text-align: left; } }

@keyframes lx-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes lx-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
@keyframes lx-tick { from { transform: scale(1.14); filter: brightness(1.5); } to { transform: none; filter: none; } }
@keyframes lx-prompt { from { opacity: 0; transform: translateY(-8px) scaleY(.92); filter: brightness(2); } to { opacity: 1; transform: none; filter: none; } }
@keyframes lx-toast { 0% { opacity: 0; transform: translate(-50%, -42%); } 12% { opacity: 1; transform: translate(-50%, -50%); } 80% { opacity: 1; } 100% { opacity: 0; transform: translate(-50%, -54%); } }
@keyframes lx-banner { 0% { opacity: 0; transform: scaleX(.2); } 14% { opacity: 1; transform: scaleX(1.04); } 22% { transform: scaleX(1); } 76% { opacity: 1; } 100% { opacity: 0; transform: scaleX(1.15); } }
@keyframes lx-ready { 0%, 100% { box-shadow: inset 0 0 12px -8px var(--c); } 50% { box-shadow: inset 0 0 22px -2px var(--c); } }
@keyframes lx-pulse { 0%, 100% { filter: drop-shadow(0 0 12px rgba(61,242,255,.55)); } 50% { filter: drop-shadow(0 0 26px rgba(61,242,255,1)); } }
@keyframes lx-pulse2 { 0%, 100% { opacity: 1; } 50% { opacity: .6; } }
@keyframes lx-shake { 0%, 100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-3px); } 80% { transform: translateX(3px); } }
@keyframes lx-panel { from { opacity: 0; transform: translateY(14px) scale(.97); } to { opacity: 1; transform: none; } }
@keyframes lx-rank { from { opacity: 0; transform: scale(2.2) rotate(-8deg); } to { opacity: 1; transform: none; } }
@keyframes lx-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .lx-root *, .lx-root *::before, .lx-root *::after { animation-duration: .01s !important; animation-iteration-count: 1 !important; transition-duration: .01s !important; } }
`;

    const ICON = {
      pause: 'M5 3.5h2.2v9H5zM8.8 3.5H11v9H8.8z',
      sound: 'M2.5 6h2.6L8.5 3v10L5.1 10H2.5zM10.6 5.4a3.6 3.6 0 010 5.2M12.4 3.6a6 6 0 010 8.8',
      mute: 'M2.5 6h2.6L8.5 3v10L5.1 10H2.5zM10.6 6l3 4M13.6 6l-3 4',
      voice: 'M2.5 3.5h11v8h-6l-3 3v-3h-2z',
      music: 'M6 12.5V4l7-1.5v8.5M6 12.5a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0zM13 11a1.8 1.8 0 11-3.6 0 1.8 1.8 0 013.6 0z',
      check: 'M3 8.6l3.2 3.2L13 5',
      freeze: 'M8 1.5v13M2.4 4.8l11.2 6.4M13.6 4.8L2.4 11.2',
      scan: 'M8 2.8a5.2 5.2 0 100 10.4 5.2 5.2 0 000-10.4zM8 6.4a1.6 1.6 0 100 3.2 1.6 1.6 0 000-3.2zM8 .8v2M8 13.2v2M.8 8h2M13.2 8h2',
    };
    function Icon({ d, fill }) {
      return h('svg', { viewBox: '0 0 16 16', fill: fill ? 'currentColor' : 'none', stroke: fill ? 'none' : 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d }));
    }
    const K = (text) => h('kbd', { className: 'lx-key' }, text);
    function Toggles({ snap, act }) {
      const items = [['sfx', tr('sfx'), ICON.sound], ['voice', tr('voice'), ICON.voice], ['music', tr('music'), ICON.music]];
      return h('div', { className: 'lx-toggles' }, items.map(([k, label, d]) =>
        h('button', { key: k, className: 'lx-tg' + (snap[k] ? '' : ' off'), onClick: () => act.toggle(k), 'aria-pressed': !!snap[k] },
          h('span', { className: 'lx-tg-ic' + (snap[k] ? '' : ' off') }, h(Icon, { d })), label + ' · ' + tr(snap[k] ? 'on' : 'off'))));
    }
    function Title({ snap, act }) {
      const decks = [['ielts', tr('deckIelts'), tr('deckIeltsSub')], ['toeic', tr('deckToeic'), tr('deckToeicSub')], ['mix', tr('deckMix'), tr('deckMixSub')]];
      const types = [['word', tr('typeWord')], ['phrase', tr('typePhrase')], ['sentence', tr('typeSentence')]];
      return h('div', { className: 'lx-overlay' },
        h('div', { className: 'lx-kicker' }, tr('kicker')),
        h('div', { className: 'lx-logo' }, 'LEXI', h('b', null, '/'), 'STRIKE'),
        h('div', { className: 'lx-logo-cn' }, '词击'),
        h('div', { className: 'lx-tagline' }, tr('tagline')),
        h('div', { className: 'lx-decks' }, decks.map(([id, t, s]) =>
          h('button', { key: id, className: 'lx-deck' + (snap.deck === id ? ' on' : ''), onClick: () => act.setDeck(id), 'aria-pressed': snap.deck === id },
            h('span', { className: 'lx-deck-t' }, t), h('span', { className: 'lx-deck-s' }, s)))),
        h('div', { className: 'lx-types' }, types.map(([id, t]) =>
          h('button', { key: id, className: 'lx-chip' + (snap.types[id] ? ' on' : ''), onClick: () => act.toggleType(id), 'aria-pressed': !!snap.types[id] },
            snap.types[id] ? h(Icon, { d: ICON.check }) : null, t))),
        h('button', { className: 'lx-start', onClick: () => act.start(false) }, tr('start'), h('small', null, tr('startSub'))),
        h('div', { className: 'lx-meta' },
          h('div', { className: 'lx-stat' }, h('b', null, fmt(snap.best)), h('span', null, tr('best'))),
          h('div', { className: 'lx-stat' }, h('b', null, snap.mastered + '/' + snap.total), h('span', null, tr('mastered'))),
          h('button', { className: 'lx-stat m', onClick: act.notebook }, h('b', null, snap.mistakeCount), h('span', null, tr('mistakes')))),
        h(Toggles, { snap, act }),
        h('div', { className: 'lx-howto' }, [tr('howto0'), tr('howto1'), tr('howto2'), h('span', null, K('1'), tr('howto3')), h('span', null, K('2'), tr('howto4')), h('span', null, K('Esc'), tr('howto5'))].map((c, i) => h('span', { key: i }, c))),
      );
    }
    function Power({ kind, snap, act }) {
      const cost = kind === 'freeze' ? FREEZE_COST : SCAN_COST;
      const have = kind === 'freeze' ? snap.freeze : snap.scan;
      const ready = have >= cost && !(kind === 'freeze' && snap.frozen);
      return h('button', {
        className: 'lx-pw' + (ready ? ' ready' : ''),
        style: { '--c': kind === 'freeze' ? '#3df2ff' : '#ffb020', '--p': Math.round((have / cost) * 100) },
        onClick: () => (kind === 'freeze' ? act.freeze() : act.scan()), 'aria-label': tr(kind), title: tr(kind),
      },
        h('span', { className: 'lx-ring' }, h(Icon, { d: ICON[kind] })),
        h('span', { className: 'lx-pw-t' }, h('span', { className: 'lx-pw-n' }, tr(kind)), h('span', { className: 'lx-pw-row' }, K(kind === 'freeze' ? '1' : '2'), ready ? h('span', { className: 'lx-pw-ready' }, tr('ready')) : null)));
    }
    function Toast({ t }) {
      if (t.kind === 'info') {
        return h('div', { className: 'lx-toast info', key: t.seq },
          h('span', { className: 'lx-toast-ic' }, h(Icon, { d: t.en === tr('frozen') ? ICON.freeze : ICON.scan })),
          h('div', { className: 'lx-toast-en' }, t.en));
      }
      const tag = t.kind === 'wrong' ? tr('wrong') : t.kind === 'breach' ? tr('breach') : tr('answer');
      return h('div', { className: 'lx-toast ' + t.kind + (t.en.length > 24 ? ' long' : ''), key: t.seq },
        h('span', { className: 'lx-toast-tag' }, tag),
        h('div', { className: 'lx-toast-en' }, t.en),
        t.zh ? h('div', { className: 'lx-toast-zh' }, t.zh) : null,
        t.sub ? h('div', { className: 'lx-toast-sub' }, t.sub) : null,
        t.right ? h('div', { className: 'lx-toast-right' }, tr('answer') + '  ' + t.right) : null);
    }
    function Hud({ snap, act, hudRef }) {
      const p = snap.prompt;
      const typeKey = p ? (p.type === 'word' ? 'typeWord' : p.type === 'phrase' ? 'typePhrase' : 'typeSentence') : '';
      const lk = snap.lock || { state: 'idle', typed: '' };
      const lockText = lk.state === 'typing' ? tr('lockTyping') : lk.state === 'hit' ? tr('lockHit') : lk.state === 'wrong' ? tr('lockWrong') : tr('target');
      return h(React.Fragment, null,
        h('div', { className: 'lx-hud', ref: hudRef },
          h('div', { className: 'lx-top' },
            h('div', null,
              h('div', { className: 'lx-k' }, tr('score')),
              h('div', { className: 'lx-score', key: snap.scoreSeq }, fmt(snap.score)),
              snap.combo > 0 ? h('div', { className: 'lx-combo' + (snap.combo > 1 ? ' on' : '') }, tr('combo') + ' ×' + snap.combo) : null),
            h('div', { className: 'lx-wave' },
              h('div', { className: 'lx-k' }, tr('wave')),
              h('div', { className: 'lx-wave-v' }, String(snap.level).padStart(2, '0')),
              h('div', { className: 'lx-wave-bar' }, Array.from({ length: WAVE_SIZE }, (_, i) => h('i', { key: i, className: i < snap.progress ? 'on' : '' })))),
            h('div', { className: 'lx-right' },
              h('div', { className: 'lx-k' }, tr('shield')),
              h('div', { className: 'lx-shield', key: 'sh' + snap.shield }, Array.from({ length: MAX_SHIELD }, (_, i) => h('i', { key: i, className: i < snap.shield ? 'on' : '' }))),
              h('div', { className: 'lx-btns' },
                h('button', { className: 'lx-ib', title: tr('sfx'), 'aria-label': tr('sfx'), onClick: () => act.toggle('sfx') }, h(Icon, { d: snap.sfx ? ICON.sound : ICON.mute })),
                h('button', { className: 'lx-ib', title: tr('paused'), 'aria-label': tr('paused'), onClick: act.pause }, h(Icon, { d: ICON.pause, fill: true }))))),
          p ? h('div', { className: 'lx-prompt', key: p.seq, style: { '--pc': TYPE_COLOR[p.type] } },
            h('div', { className: 'lx-tags' },
              h('span', { className: 'lx-tag' }, tr(typeKey)),
              h('span', { className: 'lx-tag q' }, p.deck === 'ielts' ? 'IELTS' : 'TOEIC'),
              snap.drill ? h('span', { className: 'lx-tag drill' }, tr('drillTag')) : null,
              h('span', { className: 'lx-target-k ' + lk.state }, lockText, lk.state === 'typing' && lk.typed ? h('span', { className: 'lx-typed' }, '  ' + lk.typed) : null)),
            h('div', { className: 'lx-zh' }, p.zh),
            p.ipa ? h('div', { className: 'lx-sub' }, p.pos + '  ' + p.ipa) : null,
            h('div', { className: 'lx-lock ' + lk.state }, h('svg', { viewBox: '0 0 38 38', fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, 'aria-hidden': true },
              h('circle', { cx: 19, cy: 19, r: 12 }),
              h('circle', { cx: 19, cy: 19, r: 3.2 }),
              h('path', { d: 'M19 2v7M19 29v7M2 19h7M29 19h7' }),
              h('path', { d: 'M19 9.5l2.2 3.8h-4.4z', fill: 'currentColor', stroke: 'none' })))) : null,
          snap.coach && lk.state === 'idle' ? h('div', { className: 'lx-hint', key: 'coach' }, tr('coach')) : null),
        h('div', { className: 'lx-powers' }, h(Power, { kind: 'freeze', snap, act }), h(Power, { kind: 'scan', snap, act })),
        snap.toast ? h(Toast, { t: snap.toast }) : null,
        snap.banner ? h('div', { className: 'lx-banner', key: 'b' + snap.banner.seq }, h('span', null, tr('waveBanner', { n: String(snap.banner.n).padStart(2, '0') }))) : null,
      );
    }
    function Pause({ snap, act }) {
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel' },
          h('h2', null, tr('paused')),
          h('div', { className: 'lx-sub2' }, snap.short ? tr('tooShort') : [tr('pausedHint0'), K('P'), tr('pausedHint1'), K('Esc'), tr('pausedHint2')]),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn pri', onClick: act.resume }, tr('resume')),
            h('button', { className: 'lx-btn', onClick: act.restart }, tr('restart')),
            h('button', { className: 'lx-btn', onClick: act.quit }, tr('quit'))),
          h(Toggles, { snap, act })));
    }
    function Notebook({ snap, act }) {
      const list = snap.notebook;
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel' },
          h('h2', null, tr('notebookTitle')),
          h('div', { className: 'lx-sub2' }, tr('notebookHint')),
          list.length
            ? h('div', { className: 'lx-missed' }, list.map((it) => h('div', { className: 'lx-row np', key: it.id },
              h('b', null, it.en),
              h('span', null, it.zh),
              h('span', { className: 'lx-pips', title: it.ok + '/2' }, h('em', null, it.ok + '/2'), h('i', { className: it.ok >= 1 ? 'on' : '' }), h('i')))))
            : h('div', { className: 'lx-empty' }, tr('notebookEmpty')),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn', onClick: act.closeNotebook }, tr('back')),
            list.length ? h('button', { className: 'lx-btn pri', onClick: () => act.start(true) }, tr('drill')) : null,
            list.length ? h('button', { className: 'lx-btn warn', onClick: act.clearMistakes }, tr('clear')) : null)));
    }
    const RING = 2 * Math.PI * 44;
    function Results({ snap, act }) {
      const r = snap.results;
      if (!r) return null;
      const cell = (v, k) => h('div', { className: 'lx-cell' }, h('b', null, v), h('span', null, k));
      return h('div', { className: 'lx-overlay dim' },
        h('div', { className: 'lx-panel', style: { '--rc': { S: '#ffb020', A: '#3df2ff', B: '#6dffb0', C: '#8296b8' }[r.rank], '--rt': { S: '#ffcf70', A: '#a8f6ff', B: '#b6ffd6', C: '#dbe8fa' }[r.rank] } },
          h('h2', { className: r.cleared ? 'good' : 'bad' }, tr(r.cleared ? 'cleared' : 'over')),
          h('div', { className: 'lx-rule' }),
          h('div', { className: 'lx-res-top' },
            h('div', null,
              h('div', { className: 'lx-res-k' }, tr('score')),
              h('div', { className: 'lx-res-score' }, fmt(r.score)),
              r.best ? h('div', { className: 'lx-newbest' }, tr('newBest')) : null),
            h('div', { className: 'lx-rank', title: tr('rank') },
              h('svg', { viewBox: '0 0 100 100', 'aria-hidden': true },
                h('circle', { className: 'trk', cx: 50, cy: 50, r: 44 }),
                h('circle', { className: 'tick', cx: 50, cy: 50, r: 36 }),
                h('circle', { className: 'arc', cx: 50, cy: 50, r: 44, strokeDasharray: (RING * Math.max(1, r.acc) / 100).toFixed(1) + ' ' + RING.toFixed(1), transform: 'rotate(-90 50 50)' })),
              h('b', null, r.rank))),
          h('div', { className: 'lx-grid' }, cell(r.acc + '%', tr('accuracy')), cell('×' + r.maxCombo, tr('maxCombo')), cell(String(r.level).padStart(2, '0'), tr('reached')), cell(r.correct + '/' + r.asked, tr('hits'))),
          h('div', { className: 'lx-missed' },
            h('div', { className: 'lx-missed-h' }, tr('missedTitle') + ' · ' + r.missed.length),
            r.missed.length
              ? r.missed.map((it) => h('div', { className: 'lx-row', key: it.id }, h('b', null, it.en), h('span', null, it.zh)))
              : h('div', { className: 'lx-empty' }, tr('noneMissed'))),
          h('div', { className: 'lx-btns2' },
            h('button', { className: 'lx-btn pri', onClick: () => act.start(snap.drill) }, tr('again')),
            snap.mistakeCount ? h('button', { className: 'lx-btn', onClick: () => act.start(true) }, tr('drill')) : null,
            h('button', { className: 'lx-btn', onClick: act.quit }, tr('quit')))));
    }

    const DEBUG = typeof window !== 'undefined' && (window.__LEXI_DEBUG__ === true || /[?&]lexi-debug\b/.test(location.search));
    function LexiStrikeBody({ useTabInfo }) {
      const info = useTabInfo();
      const snap = useSyncExternalStore(uiSub, uiGet);
      const [, bump] = useState(0);
      const rootRef = useRef(null);
      const canvasRef = useRef(null);
      const hudRef = useRef(null);
      const focusRoot = () => { const el = rootRef.current; if (el && document.activeElement !== el) el.focus({ preventScroll: true }); };
      useEffect(() => (localeStore ? localeStore.subscribe(() => bump((n) => n + 1)) : undefined), []);
      useEffect(() => {
        const root = rootRef.current;
        attach(canvasRef.current);
        const measure = () => {
          const r = root.getBoundingClientRect();
          resize(Math.max(220, Math.round(r.width)), Math.max(300, Math.round(r.height)), Math.min(2, window.devicePixelRatio || 1));
          if (hudRef.current) setHud(Math.round(hudRef.current.getBoundingClientRect().bottom - r.top));
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(root);
        let raf = 0;
        let last = performance.now();
        const loop = (now) => {
          raf = requestAnimationFrame(loop);
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
          last = now;
          if (!G.visible) return;
          if (G.hitStop > 0) { G.hitStop -= dt; update(dt * 0.06); } else update(dt);
          render();
        };
        raf = requestAnimationFrame(loop);
        // Progress is saved shortly after each answer; flush it when the page is hidden or closed.
        const flush = () => { if (saveTimer) persist(); };
        window.addEventListener('pagehide', flush);
        document.addEventListener('visibilitychange', flush);
        if (DEBUG) window.__lexi = { G, SAVE, UI, ITEMS, start: startRun, hitEnemy, killEnemy, explode, breach, gameOver, useFreeze, useScan, ask, typeKey, unlock, update, render, toast, banner, uiSet, togglePause, quit };
        return () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          window.removeEventListener('pagehide', flush);
          document.removeEventListener('visibilitychange', flush);
          flush();
          musicStop();
          if (DEBUG) delete window.__lexi;
        };
      }, []);
      useEffect(() => { setActive(info.tab.visible, G.focused); }, [info.tab.visible]);
      useLayoutEffect(() => {
        const root = rootRef.current;
        if (hudRef.current && root) setHud(Math.round(hudRef.current.getBoundingClientRect().bottom - root.getBoundingClientRect().top));
      }, [snap.prompt, snap.mode]);
      const act = useMemo(() => ({
        start(drill) { if (startRun(drill)) requestAnimationFrame(focusRoot); },
        setDeck(id) { SAVE.set.deck = id; persist(); sfx.click(); uiSet(uiStats()); },
        toggleType(id) {
          const t = SAVE.set.types;
          if (t[id] && Object.keys(t).filter((k) => t[k]).length <= 1) return;
          t[id] = !t[id];
          persist();
          sfx.click();
          uiSet(uiStats());
        },
        toggle(key) {
          SAVE.set[key] = !SAVE.set[key];
          persist();
          auResume();
          sfx.click();
          if (key === 'music') musicSync();
          uiSet(uiStats());
        },
        pause() { togglePause(); },
        resume() { if (G.mode === 'paused') togglePause(); requestAnimationFrame(focusRoot); },
        restart() { startRun(!!(G.run && G.run.drill)); requestAnimationFrame(focusRoot); },
        quit() { quit(); requestAnimationFrame(focusRoot); },
        notebook() { G.mode = 'notebook'; sfx.click(); uiSet({ mode: 'notebook' }); },
        closeNotebook() { G.mode = 'title'; sfx.click(); uiSet(Object.assign({ mode: 'title' }, uiStats())); },
        clearMistakes() { SAVE.mistakes = {}; persist(); sfx.click(); uiSet(uiStats()); },
        freeze() { useFreeze(); requestAnimationFrame(focusRoot); },
        scan() { useScan(); requestAnimationFrame(focusRoot); },
      }), []);
      const onKey = (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.keyCode === 229) return;
        const k = e.key;
        const onRoot = e.target === rootRef.current;
        if (snap.mode === 'title') { if (k === 'Enter' && onRoot) { e.preventDefault(); act.start(false); } return; }
        if (snap.mode === 'notebook') { if (k === 'Escape') { e.preventDefault(); act.closeNotebook(); } return; }
        if (snap.mode === 'over') { if (k === 'Enter' && onRoot) { e.preventDefault(); act.start(snap.drill); } return; }
        if (snap.mode === 'paused') {
          if (k === 'Escape' || k === 'Enter' || k === 'p' || k === 'P') { e.preventDefault(); act.resume(); }
          return;
        }
        if (snap.mode !== 'playing') return;
        if (k === 'Escape') { e.preventDefault(); if (G.lock) unlock(); else act.pause(); return; }
        if (k === 'Backspace') { e.preventDefault(); unlock(); return; }
        if (k === '1') { e.preventDefault(); useFreeze(); return; }
        if (k === '2' || k === 'Tab') { e.preventDefault(); useScan(); return; }
        if (k === ' ') { e.preventDefault(); return; }
        if (k.length === 1) {
          const ch = k.toLowerCase();
          if (/[a-z0-9]/.test(ch)) { e.preventDefault(); auResume(); typeKey(ch); }
        }
      };
      const ptr = (e) => {
        const r = canvasRef.current.getBoundingClientRect();
        G.ptr.x = e.clientX - r.left;
        G.ptr.y = e.clientY - r.top;
        G.ptr.inside = true;
      };
      return h('div', {
        className: 'lx-root' + (snap.mode === 'playing' ? ' lx-playing' : ''), 'data-lexi-strike': 'root', ref: rootRef, tabIndex: 0,
        onKeyDown: onKey,
        onFocus: () => setActive(G.visible, true),
        onBlur: (e) => { const root = e.currentTarget; setTimeout(() => { if (!root.contains(document.activeElement)) setActive(G.visible, false); }, 0); },
        onPointerDown: () => { auResume(); focusRoot(); },
      },
        h('style', null, CSS),
        h('canvas', {
          className: 'lx-canvas', ref: canvasRef,
          onPointerMove: ptr,
          onPointerDown: (e) => { if (e.button !== 0) return; ptr(e); G.ptr.down = true; e.preventDefault(); fire(); },
          onPointerUp: () => { G.ptr.down = false; },
          onPointerCancel: () => { G.ptr.down = false; },
          onPointerLeave: () => { G.ptr.inside = false; G.ptr.down = false; },
          onContextMenu: (e) => e.preventDefault(),
        }),
        snap.mode === 'playing' || snap.mode === 'paused' || snap.mode === 'over' ? h(Hud, { snap, act, hudRef }) : null,
        snap.mode === 'title' ? h(Title, { snap, act }) : null,
        snap.mode === 'notebook' ? h(Notebook, { snap, act }) : null,
        snap.mode === 'paused' ? h(Pause, { snap, act }) : null,
        snap.mode === 'over' ? h(Results, { snap, act }) : null,
      );
    }

// ───── 90-tail.js ─────
    function LexiGlyph({ size = 16, className }) {
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true, className },
        h('path', { d: 'M8 1.6l2.9 5H9.3v3.6H6.7V6.6H5.1z', fill: 'currentColor' }),
        h('path', { d: 'M3.2 13h9.6', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
        h('path', { d: 'M5.6 10.7h4.8', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', opacity: 0.6 }),
      );
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        // Copy follows the host language when the locale service is mounted; otherwise the browser language decides.
        ctx.inject(['locale'], (ctx) => {
          ctx.effect(() => ctx.locale.register(NS, { zh: DICT.zh, en: DICT.en }), 'lexi-strike: dictionaries');
          tr = ctx.locale.bind(NS);
          localeStore = ctx.locale;
        });
        // The tab type only exists where the right sidebar is mounted.
        ctx.inject(['sidebarRightTabs'], (ctx) => {
          ctx.effect(() => ctx.sidebarRightTabs.register({
            id: PKG,
            kind: KIND,
            keepMounted: true,
            title: () => tr('tabTitle'),
            guide: [{ id: KIND, order: 60, title: () => tr('guideTitle'), description: () => tr('guideDesc'), icon: LexiGlyph }],
          }), 'lexi-strike: tab type');
        });
        ctx.slots.inject('sidebar.right.pane.tab', () => ctx.slots.register(
          { name: 'sidebar.right.pane.tab', key: PKG },
          LexiStrikeBody,
        ));
      },
    };
  },
});
