/* 闲龙 H5 演示镜像 —— 纯前端，无任何网络请求。
   物品/用户/交易均来自 database/seed.ts 的虚构种子，仅用于演示。
   中英双语：静态文案走 data-zh / data-en，动态文案走 T[lang]。 */

const LISTINGS = [
  {
    id: 'l1', type: 'TEXTBOOK', title: '微积分教材 · 第八版',
    en: 'Calculus, Early Transcendentals',
    priceCent: 3500, course: 'MAT1001', edition: '第8版', editionEn: '8th ed.',
    defects: '有少量铅笔笔记，无已知缺页',
    defectsEn: 'A few pencil notes, no known missing pages',
    area: '上园公共区', tag: '教材', owner: '阿晴 · 开发卖家', ownerEn: 'A-Qing · demo seller',
  },
  {
    id: 'l2', type: 'DORM', title: '宿舍阅读台灯',
    en: 'Desk Lamp',
    priceCent: 2800, course: '', edition: '', editionEn: '',
    defects: '底座有轻微划痕',
    defectsEn: 'Minor scratches on the base',
    area: '下园公共区', tag: '宿舍整理', owner: '阿晴 · 开发卖家', ownerEn: 'A-Qing · demo seller',
  },
  {
    id: 'l3', type: 'TEXTBOOK', title: '线性代数教材 · 第六版',
    en: 'Linear Algebra',
    priceCent: 4200, course: 'MAT1002', edition: '第6版', editionEn: '6th ed.',
    defects: '封面折痕，内页完整',
    defectsEn: 'Creased cover, pages intact',
    area: '上园公共区', tag: '教材', owner: '阿晴 · 开发卖家', ownerEn: 'A-Qing · demo seller',
  },
  {
    id: 'l4', type: 'DORM', title: '收纳篮 · 免费赠送',
    en: 'Storage Basket',
    priceCent: 0, course: '', edition: '', editionEn: '',
    defects: '边缘磨损，已清洁',
    defectsEn: 'Worn edges, cleaned',
    area: '下园公共区', tag: '宿舍整理', owner: '阿晴 · 开发卖家', ownerEn: 'A-Qing · demo seller',
  },
  {
    id: 'w1', type: 'WANT', title: '求购微积分第八版教材',
    en: 'Wanted: Calculus, 8th ed.',
    priceCent: 0, budgetMin: 2000, budgetMax: 5000,
    course: 'MAT1001', edition: '第8版', editionEn: '8th ed.',
    defects: '有笔记可以接受，请如实说明缺页情况',
    defectsEn: 'Notes are fine; please state honestly if pages are missing',
    area: '下园公共区', tag: '求购', owner: '小周 · 开发买家', ownerEn: 'Xiao Zhou · demo buyer',
  },
];

/* 自绘缩略图（内联 SVG，不用任何外部素材，也不发网络请求） */
const ART = {
  TEXTBOOK: '<rect x="26" y="24" width="44" height="50" rx="4" fill="#fff" stroke="#245943" stroke-width="3"/><line x1="34" y1="38" x2="62" y2="38" stroke="#245943" stroke-width="3"/><line x1="34" y1="48" x2="56" y2="48" stroke="#9fb59c" stroke-width="3"/><line x1="34" y1="58" x2="52" y2="58" stroke="#9fb59c" stroke-width="3"/>',
  DORM: '<path d="M38 44 L58 44 L64 26 L32 26 Z" fill="#fff" stroke="#245943" stroke-width="3"/><line x1="48" y1="44" x2="48" y2="68" stroke="#245943" stroke-width="3"/><line x1="36" y1="70" x2="60" y2="70" stroke="#245943" stroke-width="3"/>',
  WANT: '<circle cx="48" cy="46" r="20" fill="#fff" stroke="#245943" stroke-width="3"/><line x1="48" y1="36" x2="48" y2="56" stroke="#245943" stroke-width="3"/><line x1="38" y1="46" x2="58" y2="46" stroke="#245943" stroke-width="3"/>',
};
const ART_BG = { TEXTBOOK: '#e7efe4', DORM: '#f2ece0', WANT: '#eae6f0' };

function art(kind) {
  const k = ART[kind] ? kind : 'TEXTBOOK';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">`
    + `<rect width="96" height="96" rx="14" fill="${ART_BG[k]}"/>${ART[k]}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

LISTINGS.forEach((it) => {
  it.img = it.type === 'DORM' ? art(it.id === 'l4' ? 'DORM' : 'DORM') : art(it.type);
});

/* 会话列表：unread 决定底栏红点与卡片上的数字 */
const CONVS = [
  {
    id: 'c1', listing: 'l1', unread: 1,
    timeZh: '14:06', timeEn: '14:06',
    nameZh: '阿晴 · 开发卖家', nameEn: 'A-Qing · demo seller',
    prevZh: '微积分教材 · 第八版 — 可以约在图书馆外吗？',
    prevEn: 'Calculus, 8th ed. — can we meet outside the library?',
  },
  {
    id: 'c2', listing: 'l4', unread: 0,
    timeZh: '昨天', timeEn: 'Yesterday',
    nameZh: '小周 · 开发买家', nameEn: 'Xiao Zhou · demo buyer',
    prevZh: '收纳篮 · 免费赠送 — 明天下午我过来拿',
    prevEn: 'Storage basket · free — picking it up tomorrow afternoon',
  },
];

function updateTabBadge() {
  const n = CONVS.reduce((s, c) => s + c.unread, 0);
  const el = $('#tab-badge');
  if (!el) return;
  el.hidden = n === 0;
  el.textContent = n > 9 ? '9+' : String(n);
}

function renderConvs() {
  $('#convs').innerHTML = CONVS.map((c) => `
    <button class="card conv" data-conv="${c.id}">
      <div class="conv-main">
        <div class="card-title">${esc(LANG === 'en' ? c.nameEn : c.nameZh)}</div>
        <div class="card-sub">${esc(LANG === 'en' ? c.prevEn : c.prevZh)}</div>
      </div>
      <div class="conv-right">
        <span class="conv-time">${esc(LANG === 'en' ? c.timeEn : c.timeZh)}</span>
        ${c.unread ? `<span class="badge">${c.unread}</span>` : ''}
      </div>
    </button>`).join('');
  $$('#convs .conv').forEach((b) => b.addEventListener('click', () => openConv(b.dataset.conv)));
  updateTabBadge();
}

function openConv(id) {
  const c = CONVS.find((x) => x.id === id) || CONVS[0];
  c.unread = 0;
  state.listing = LISTINGS.find((l) => l.id === c.listing) || LISTINGS[0];
  tradeStep = 0;
  renderConvs();
  renderChat();
  nav('chat');
}

const T = {
  zh: {
    free: '免费赠送', budget: (a, b) => `预算 ${a}–${b}`,
    type: { TEXTBOOK: '教材', DORM: '宿舍用品', WANT: '求购' },
    tag: { 教材: '教材', 宿舍整理: '宿舍整理', 求购: '求购' },
    area: {
      '上园公共区': '上园公共区', '下园公共区': '下园公共区', '图书馆外公共区': '图书馆外公共区',
    },
    dlCategory: '类别', dlCourse: '课程代码', dlEdition: '版次', dlArea: '交接区域',
    dlSeller: '发布者', dlReview: '审核状态', approved: '已通过（图片 + 发布双审）',
    defects: '瑕疵与成色', tradeRules: '交易规则',
    rulesText: '确认卡锁定当前版本与价格，之后改价会生成新版本、需双方重确认。线下当面验货后再付款。',
    contact: '联系卖家', contactWant: '我有这本，联系 TA',
    bubbles: (title, area) => [
      { text: `你好，${title}还在的，可以面交。`, time: '14:02', mine: false },
      { text: `可以约在${area}吗？我先看看有没有缺页。`, time: '14:05', mine: true, read: true },
      { text: '没问题，我按实际成色说明，不隐瞒。', time: '14:06', mine: false },
    ],
    cardTitle: '交易确认卡 · 版本 v1',
    cardIntro: '这是一张双方都能看见的交易备忘：写清卖什么、多少钱、在哪交，以及现在轮到谁做什么。点下面按钮走过四步，交易才结束。',
    steps: [
      { who: '卖家', text: '生成确认卡', hint: '卖家把版本、价格和交接地点写进卡片；写进去之后，价格就不再临时改。' },
      { who: '买家', text: '接受并预约', hint: '先核对卡片上的信息与实物一致，再选一个见面时间。' },
      { who: '买家', text: '确认收到并付款', hint: '当面验完货再点付款；没验货不要点。' },
      { who: '卖家', text: '确认交付并收款', hint: '卖家确认已交付并收款，这笔交易才算结束。' },
    ],
    btns: ['生成确认卡', '接受并预约', '确认收到并付款', '卖家确认交付并收款', '已完成'],
    nowStep: (i, n, who, hint) => `现在这一步（${i} / ${n}）：${who} —— ${hint}`,
    readMark: '已读', sentMark: '已送达',
    legend: (seller) => `卖家 = ${seller}　买家 = 我`,
    tradeDone: '交易已完成。任一方可提交投诉，后台指派客服处理。',
    tradeDoing: '每一步都会留痕，任一方可提交投诉并申请复核。',
    rules: [
      '只在校内公共区交接，不进入宿舍楼内。',
      '如实填写瑕疵；隐瞒瑕疵会被下架并计入记录。',
      '先审图片、再审发布；两审通过才公开。',
      '交易确认卡锁定版本与价格，线下当面验货后再付款。',
      '买家确认收到并付款、卖家确认交付收款，交易才算完成。',
    ],
    about: '闲龙是一个校园内的二手与求购工具：让教材和宿舍闲置在同校同学之间流转，而不是散落在几十个微信群里。本页是可点开的 H5 演示镜像，真实作品是原生微信小程序。',
    err: (m) => '请填写：' + m.join('、'),
    f: { title: '标题', price: '价格', defects: '瑕疵与成色', photos: '至少一张附图' },
  },
  en: {
    free: 'Free', budget: (a, b) => `Budget ${a}–${b}`,
    type: { TEXTBOOK: 'Textbook', DORM: 'Dorm item', WANT: 'Wanted' },
    tag: { 教材: 'Textbook', 宿舍整理: 'Dorm clear-out', 求购: 'Wanted' },
    area: {
      '上园公共区': 'Upper common area', '下园公共区': 'Lower common area',
      '图书馆外公共区': 'Outside the library',
    },
    dlCategory: 'Category', dlCourse: 'Course code', dlEdition: 'Edition', dlArea: 'Hand-over area',
    dlSeller: 'Seller', dlReview: 'Review', approved: 'Approved (image + post review)',
    defects: 'Defects & condition', tradeRules: 'Trade rules',
    rulesText: 'The confirmation card locks the current edition and price; changing the price creates a new version that both sides must confirm again. Inspect the item in person before paying.',
    contact: 'Contact seller', contactWant: 'I have this one — contact them',
    bubbles: (title, area) => [
      { text: `Hi, ${title} is still available — we can meet on campus.`, time: '14:02', mine: false },
      { text: `Shall we meet at ${area}? I'd like to check for missing pages first.`, time: '14:05', mine: true, read: true },
      { text: 'Sure. I describe the real condition, no hiding.', time: '14:06', mine: false },
    ],
    cardTitle: 'Trade confirmation card · v1',
    cardIntro: 'A shared receipt both sides can see: what is being sold, for how much, where to meet — and whose turn it is now. Four steps, then the trade closes.',
    steps: [
      { who: 'Seller', text: 'issues the card', hint: 'The seller puts the edition, price and meeting spot on the card; once written, the price stops moving.' },
      { who: 'Buyer', text: 'accepts and books', hint: 'Check that the card matches the item, then pick a time to meet.' },
      { who: 'Buyer', text: 'confirms receipt and pays', hint: 'Inspect the item in person first; only then pay.' },
      { who: 'Seller', text: 'confirms hand-over and payment', hint: 'The trade closes when the seller confirms hand-over and payment.' },
    ],
    btns: ['Generate card', 'Accept and book', 'Confirm receipt and pay', 'Seller: confirm hand-over', 'Completed'],
    nowStep: (i, n, who, hint) => `Step ${i} of ${n} — ${who}: ${hint}`,
    readMark: 'Read', sentMark: 'Sent',
    legend: (seller) => `Seller = ${seller}　Buyer = me`,
    tradeDone: 'Trade complete. Either side may file a complaint; support will pick it up.',
    tradeDoing: 'Every step is on record; either side can file a complaint and request a review.',
    rules: [
      'Hand over at campus common areas only; never inside dorm buildings.',
      'Describe defects honestly; hidden defects get the listing taken down.',
      'Images are reviewed first, then the post; only then does it go public.',
      'The confirmation card locks the edition and price. Inspect in person before paying.',
      'The trade completes only when the buyer confirms receipt and payment and the seller confirms hand-over and payment.',
    ],
    about: 'Xianlong is a campus marketplace for second-hand textbooks and dorm items, so they circulate within the same school instead of scattering across dozens of WeChat groups. This page is a clickable H5 mirror; the real product is a native WeChat Mini Program.',
    err: (m) => 'Please fill in: ' + m.join(', '),
    f: { title: 'title', price: 'price', defects: 'defects & condition', photos: 'at least one photo' },
  },
};

let LANG = 'zh';
const state = { type: 'ALL', area: 'ALL', q: '', current: 'home', listing: null };

/* ---------- 工具 ---------- */
const t = () => T[LANG];
const yuan = (c) => '¥' + (c / 100).toFixed(c % 100 ? 2 : 0);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const titleOf = (it) => (LANG === 'en' ? it.en : it.title);
const subOf = (it) => (LANG === 'en' ? it.title : it.en);
const areaOf = (it) => t().area[it.area] || it.area;
const ownerOf = (it) => (LANG === 'en' ? it.ownerEn : it.owner);
const editionOf = (it) => (LANG === 'en' ? it.editionEn : it.edition);
const defectsOf = (it) => (LANG === 'en' ? it.defectsEn : it.defects);
const priceOf = (it) => (it.type === 'WANT'
  ? t().budget(yuan(it.budgetMin), yuan(it.budgetMax))
  : (it.priceCent === 0 ? t().free : yuan(it.priceCent)));

/* ---------- 语言 ---------- */
function applyStatic() {
  document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';
  $$('[data-zh]').forEach((el) => {
    const v = LANG === 'en' ? el.dataset.en : el.dataset.zh;
    if (v != null) el.innerHTML = v;
  });
  $$('[data-zh-ph]').forEach((el) => {
    el.placeholder = LANG === 'en' ? el.dataset.enPh : el.dataset.zhPh;
  });
  $('#rules').innerHTML = t().rules.map((r) => `<li>${esc(r)}</li>`).join('');
  $('#about-text').textContent = t().about;
}

function setLang(l) {
  LANG = l;
  applyStatic();
  renderList();
  renderConvs();
  if (state.listing && state.current === 'detail') {
    const id = state.listing.id;
    openDetail(id, true);
  } else if (state.current === 'chat') {
    renderChat();
  }
}

/* ---------- 路由 ---------- */
function nav(screen) {
  state.current = screen;
  $$('.screen').forEach((el) => { el.hidden = el.dataset.screen !== screen; });
  $$('.tab').forEach((el) => el.classList.toggle('selected', el.dataset.nav === screen));
  $('#viewport').scrollTop = 0;
}

/* ---------- 列表 ---------- */
function renderList() {
  const q = state.q.trim().toLowerCase();
  const rows = LISTINGS.filter((it) => {
    if (state.type !== 'ALL' && it.type !== state.type) return false;
    if (state.area !== 'ALL' && it.area !== state.area) return false;
    if (!q) return true;
    return (it.title + ' ' + it.en + ' ' + it.course).toLowerCase().includes(q);
  });

  $('#list').innerHTML = rows.map((it) => `
    <button class="card item" data-id="${it.id}">
      <img class="thumb" src="${it.img}" alt="" />
      <div class="body">
        <div class="card-top">
          <div class="card-title">${esc(titleOf(it))}</div>
          <div class="price">${priceOf(it)}</div>
        </div>
        <div class="card-sub">${esc(subOf(it))}${it.course ? ' · ' + it.course : ''}</div>
        <div class="tags">
          <span class="tag ${it.type === 'WANT' ? 'want' : ''}">${esc(t().tag[it.tag] || it.tag)}</span>
          <span class="tag">${esc(areaOf(it))}</span>
          ${it.edition ? `<span class="tag">${esc(editionOf(it))}</span>` : ''}
        </div>
      </div>
    </button>`).join('');

  $('#empty').hidden = rows.length > 0;
  $$('#list .card').forEach((b) => b.addEventListener('click', () => openDetail(b.dataset.id)));
}

function openDetail(id, keepScreen) {
  const it = LISTINGS.find((x) => x.id === id);
  if (!it) return;
  state.listing = it;

  $('#detail-body').innerHTML = `
    <div class="card-top" style="margin-top:6px">
      <div>
        <div class="card-title" style="font-size:17px">${esc(titleOf(it))}</div>
        <div class="card-sub">${esc(subOf(it))}</div>
      </div>
      <div class="price" style="font-size:17px">${priceOf(it)}</div>
    </div>

    <img class="detail-img" src="${it.img}" alt="" />

    <dl class="dl">
      <div class="dl-row"><dt>${t().dlCategory}</dt><dd>${esc(t().type[it.type])}</dd></div>
      <div class="dl-row"><dt>${t().dlCourse}</dt><dd>${it.course || '—'}</dd></div>
      <div class="dl-row"><dt>${t().dlEdition}</dt><dd>${it.edition ? esc(editionOf(it)) : '—'}</dd></div>
      <div class="dl-row"><dt>${t().dlArea}</dt><dd>${esc(areaOf(it))}</dd></div>
      <div class="dl-row"><dt>${t().dlSeller}</dt><dd>${esc(ownerOf(it))}</dd></div>
      <div class="dl-row"><dt>${t().dlReview}</dt><dd>${t().approved}</dd></div>
    </dl>

    <h3 class="sec">${t().defects}</h3>
    <p class="hint">${esc(defectsOf(it))}</p>

    <h3 class="sec">${t().tradeRules}</h3>
    <p class="hint">${t().rulesText}</p>

    <button class="primary" id="contact">${it.type === 'WANT' ? t().contactWant : t().contact}</button>
  `;
  $('#contact').addEventListener('click', () => { state.listing = it; tradeStep = 0; renderChat(); nav('chat'); });
  if (!keepScreen) nav('detail');
}

/* ---------- 交易流程 ---------- */
let tradeStep = 0;

function renderChat() {
  const it = state.listing || LISTINGS[0];
  $('#chat-title').textContent = ownerOf(it);

  const b = t().bubbles(titleOf(it), areaOf(it));
  $('#bubbles').innerHTML = b.map((m) => `
    <div class="bub ${m.mine ? 'me' : 'them'}">
      <div class="bub-text">${esc(m.text)}</div>
      <div class="bub-meta">${m.time}${m.mine ? ' · ' + (m.read ? t().readMark : t().sentMark) : ''}</div>
    </div>`).join('');

  const steps = t().steps;
  const cur = Math.min(tradeStep, steps.length - 1);

  $('#trade-box').innerHTML = `
    <h4>${t().cardTitle}</h4>
    <div class="card-sub" style="margin-bottom:2px">
      ${esc(titleOf(it))} · ${priceOf(it)} · ${esc(areaOf(it))}
    </div>
    <div class="legend">${esc(t().legend(ownerOf(it)))}</div>
    <p class="card-intro">${esc(t().cardIntro)}</p>
    <ul class="steps">
      ${steps.map((s, i) => `
        <li class="${i < tradeStep ? 'done' : ''} ${i === tradeStep ? 'cur' : ''}">
          <span class="mk">✓</span>
          <span class="step-body"><b class="who">${esc(s.who)}</b>${esc(s.text)}</span>
        </li>`).join('')}
    </ul>
    <div class="now">${esc(tradeStep <= 3 ? t().nowStep(tradeStep + 1, steps.length, steps[tradeStep].who, steps[tradeStep].hint) : t().tradeDone)}</div>
    <button class="primary" id="trade-next" ${tradeStep > 3 ? 'disabled' : ''}>${t().btns[tradeStep]}</button>
    <p class="hint" style="margin-bottom:0">${t().tradeDoing}</p>
  `;

  const next = $('#trade-next');
  if (next && tradeStep <= 3) next.addEventListener('click', () => { tradeStep += 1; renderChat(); });
}

function setTrade(step) { tradeStep = step; renderChat(); }

/* ---------- 附图（本地预览，不上传） ---------- */
const PHOTOS = [];
function renderUploads() {
  $('#uploads').innerHTML = PHOTOS.map((src) => `<img src="${src}" alt="" />`).join('');
}
$('#imgs').addEventListener('change', (e) => {
  Array.from(e.target.files || []).forEach((file) => {
    const r = new FileReader();
    r.onload = () => { PHOTOS.push(r.result); renderUploads(); };
    r.readAsDataURL(file);
  });
  e.target.value = '';
});
$('#use-sample').addEventListener('click', () => {
  const pick = LISTINGS[0].img;
  if (!PHOTOS.includes(pick)) PHOTOS.push(pick);
  renderUploads();
});

/* ---------- 发布表单 ---------- */
$('#pub-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = $('#pub-err');
  const need = ['title', 'price', 'defects'];
  const miss = need.filter((k) => !String(f.get(k) || '').trim());
  if (!PHOTOS.length) miss.push('photos');
  if (miss.length) {
    err.hidden = false;
    err.textContent = t().err(miss.map((m) => t().f[m]));
    return;
  }
  err.hidden = true;
  $('#pub-form').hidden = true;
  $('#pub-ok').hidden = false;
});

/* ---------- 事件绑定 ---------- */
$$('[data-nav]').forEach((b) => b.addEventListener('click', () => {
  nav(b.dataset.nav);
  if (b.dataset.nav === 'publish') {
    $('#pub-form').hidden = false;
    $('#pub-ok').hidden = true;
  }
}));

$$('#type-tabs .chip').forEach((c) => c.addEventListener('click', () => {
  state.type = c.dataset.type;
  $$('#type-tabs .chip').forEach((x) => x.classList.toggle('selected', x === c));
  renderList();
}));

$$('#area-tabs .chip').forEach((c) => c.addEventListener('click', () => {
  state.area = c.dataset.area;
  $$('#area-tabs .chip').forEach((x) => x.classList.toggle('selected', x === c));
  renderList();
}));

$('#q').addEventListener('input', (e) => { state.q = e.target.value; renderList(); });

$$('[data-open-chat]').forEach((b) => b.addEventListener('click', () => openConv('c1')));

$('#restart').addEventListener('click', () => { tradeStep = 0; renderChat(); });

$('#lang').addEventListener('click', () => setLang(LANG === 'zh' ? 'en' : 'zh'));

/* ---------- 启动 ---------- */
applyStatic();
renderList();
renderConvs();
nav('home');
