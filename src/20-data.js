    // ───── Content ─────
    // Words come from a generated corpus (src/19-words.js): real exam lists joined with ECDICT
    // glosses, IPA and COCA frequency. Phrases and sentences below are hand-curated.
    const ITEMS = [];
    const ITEMS_BY_ID = {};

    // Line format: word \t ipa \t pos \t zh \t rank \t tagbits (1 ielts, 2 toeic, ...).
    // ECDICT marks stress with an ASCII apostrophe; renderers want the real IPA stress mark.
    const fixIpa = (s) => String(s || '').replace(/'/g, 'ˈ').replace(/:/g, 'ː');
    const WORDS = [];
    for (const line of RAW_WORDS.split('\n')) {
      if (!line) continue;
      const f = line.split('\t');
      if (f.length < 6) continue;
      const bits = Number(f[5]) || 0;
      const decks = [];
      if (bits & 1) decks.push('ielts');
      if (bits & 2) decks.push('toeic');
      WORDS.push({
        en: f[0], ipa: fixIpa(f[1]), pos: f[2], zh: f[3], rank: Number(f[4]) || 99999,
        decks, basic: (Number(f[4]) || 99999) < 1000,
      });
    }

    // Extra study material, keyed by headword: example sentence, word forms, short definition.
    function indexLines(raw, fields) {
      const map = new Map()
      if (typeof raw !== 'string') return map
      for (const line of raw.split('\n')) {
        if (!line) continue
        const f = line.split('\t')
        if (f.length < fields) continue
        map.set(f[0], f.length >= 3 ? [f[1], f[2]] : [f[1]])
      }
      return map
    }
    const EX = indexLines(typeof RAW_EX === 'string' ? RAW_EX : '', 3);
    const FORMS = indexLines(typeof RAW_FORMS === 'string' ? RAW_FORMS : '', 2);
    const DEFS = indexLines(typeof RAW_DEFS === 'string' ? RAW_DEFS : '', 2);

    function register(it) {
      ITEMS.push(it);
      ITEMS_BY_ID[it.id] = it;
    }
    function addItems(deck, type, rows) {
      for (const r of rows) {
        const it = type === 'word'
          ? { en: r[0], ipa: fixIpa(r[1]), pos: r[2], zh: r[3], decks: [deck] }
          : { en: r[0], zh: r[1], decks: [deck] };
        it.id = deck + ':' + type + ':' + it.en;
        it.deck = deck;
        it.type = type;
        register(it);
      }
    }
    // A word is one item even when both exam lists use it, so mastery follows the word, not the deck.
    for (const w of WORDS) {
      const ex = EX.get(w.en);
      const forms = FORMS.get(w.en);
      const def = DEFS.get(w.en);
      register({
        id: 'word:' + w.en, en: w.en, ipa: w.ipa, pos: w.pos, zh: w.zh,
        rank: w.rank, basic: w.basic, decks: w.decks, deck: w.decks[0], type: 'word',
        ex: ex ? ex[0] : '', exzh: ex ? ex[1] : '', forms: forms ? forms[0] : '', def: def ? def[0] : '',
      });
    }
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
    addItems('ielts', 'phrase', IELTS_PHRASES);
    addItems('ielts', 'sentence', IELTS_SENTENCES);
    addItems('toeic', 'phrase', TOEIC_PHRASES);
    addItems('toeic', 'sentence', TOEIC_SENTENCES);
    // The letters a player actually types for an item: lower-case letters and digits only.
    for (const it of ITEMS) {
      it.keys = it.en.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (!it.rank) it.rank = 99999;
    }
