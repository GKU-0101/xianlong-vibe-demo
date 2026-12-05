/* 闲龙 H5 演示镜像 —— 纯前端，无任何网络请求。
   物品/用户/交易均来自 database/seed.ts 的虚构种子，仅用于演示。
   中英双语：静态文案走 data-zh / data-en，动态文案走 T[lang]。
   交易确认卡：卖家发起（独立一屏），买家确认；双方各确认一次才完成。 */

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

/* 自绘缩略图（内联 SVG，不用外部素材，不发网络请求） */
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

LISTINGS.forEach((it) => { it.img = art(it.type); });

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

/* ---------- 文案 ---------- */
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
    rulesText: '确认卡由卖家发起、锁住价格与地点；买家确认后双方按卡执行。当面验货再付款，任一方都能取消。',
    contact: '联系卖家', contactWant: '我有这本，联系 TA',
    bubbles: (title, area) => [
      { text: `你好，${title}还在的，可以面交。`, time: '14:02', mine: false },
      { text: `可以约在${area}吗？我先看看有没有缺页。`, time: '14:05', mine: true, read: true },
      { text: '没问题，我按实际成色说明，不隐瞒。', time: '14:06', mine: false },
    ],
    roleHint: (r) => (r === 'seller' ? '你正在以「卖家」身份演示，只有卖家能发起确认卡' : '你正在以「买家」身份演示，确认卡由卖家发起'),
    meBuyer: '小林 · 开发买家', meSeller: '阿晴 · 开发卖家',
    cardTitle: '交易确认卡',
    cardNone: '还没有确认卡。',
    cardNoneSeller: '聊得差不多了，就把条件写成一张确认卡发给买家 —— 价格、地点、瑕疵一次写清，之后谁都不能改口。',
    cardNoneBuyer: '等卖家发起确认卡。卡来了会在对话里冒出来。',
    issueBtn: '发起交易确认卡',
    openBtn: '打开这张确认卡',
    issueCta: '发出给买家',
    acceptCta: '确认接受',
    backChat: '先不确认，回到对话',
    cancelCta: '取消这次交易',
    withdrawCta: '撤回这张卡',
    buyerPayCta: '我确认已验货并付款',
    sellerDoneCta: '我确认已交付并收款',
    statusPending: '待买家确认', statusConfirmed: '待见面交接', statusDone: '已完成', statusCancelled: '已取消',
    orderTitle: '订单状态',
    nextSellerPending: '已发给买家，等对方确认。确认后你会在对话里看到提示。',
    nextBuyerPending: '卖家发来一张确认卡。确认后按卡上的地点和时间当面交易。',
    nextBuyerConfirmed: '见面验货，没问题再点下面的按钮确认付款。没验货不要点。',
    nextSellerConfirmed: '等买家验货付款。收到钱后再点下面的按钮确认交付。',
    nextDone: '双方都确认过了，这笔交易已完成。',
    nextWaitSeller: '你已确认付款，等卖家确认交付。',
    termsPrice: '成交价', termsArea: '交接地点', termsDefects: '瑕疵说明（卖家承诺）',
    sellerPromise: '卖家承诺：实物与描述一致，缺页、划痕、笔记都已如实写在上面。',
    buyerPromise: '买家承诺：当面验货后付款，不事后压价、不无故不赴约。',
    buyerPromiseNote: '两条都写了，这张卡才对双方都有约束力 —— 不只是给卖家免责。',
    timeline: '进度',
    tlIssue: '卖家发起确认卡', tlAccept: '买家确认，进入待见面交接', tlBuyer: '买家验货后付款', tlSeller: '卖家确认交付，交易完成',
    sysIssue: (who) => `${who} 发起了一张交易确认卡`,
    sysAccept: '买家已确认，双方按卡执行',
    sysDone: '双方都已确认，交易完成',
    sysCancel: (who) => `${who} 取消了这次交易`,
    cardTip: '确认卡是独立的一屏，看完点返回就回到对话，聊天记录不受影响。',
    whoBuyer: '买家', whoSeller: '卖家',
    restartBtn: '↺ 重置整个演示',
    waitBuyerHint: '等买家确认。想改条件就撤回，重新发一张。',
    readMark: '已读', sentMark: '已送达',
    rules: [
      '只在校内公共区交接，不进入宿舍楼内。',
      '如实填写瑕疵；隐瞒瑕疵会被下架并计入记录。',
      '先审图片、再审发布；两审通过才公开。',
      '确认卡由卖家发起、写清价格与地点；买家确认后双方按卡执行。',
      '买家确认已验货并付款、卖家确认已交付并收款，交易才算完成。',
      '任一方都能取消；取消会在对话里留一条记录。',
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
    rulesText: 'The seller issues the card and locks the price and meeting spot; once the buyer accepts, both sides follow it. Inspect before paying, and either side can cancel.',
    contact: 'Contact seller', contactWant: 'I have this one — contact them',
    bubbles: (title, area) => [
      { text: `Hi, ${title} is still available — we can meet on campus.`, time: '14:02', mine: false },
      { text: `Shall we meet at ${area}? I'd like to check for missing pages first.`, time: '14:05', mine: true, read: true },
      { text: 'Sure. I describe the real condition, no hiding.', time: '14:06', mine: false },
    ],
    roleHint: (r) => (r === 'seller' ? 'You are acting as the seller — only the seller can issue the card' : 'You are acting as the buyer — the seller issues the card'),
    meBuyer: 'Xiao Lin · demo buyer', meSeller: 'A-Qing · demo seller',
    cardTitle: 'Trade confirmation card',
    cardNone: 'No card yet.',
    cardNoneSeller: 'Once you have agreed in chat, turn the terms into a card and send it — price, place and defects in one place, so nothing can be renegotiated later.',
    cardNoneBuyer: 'Waiting for the seller to issue a card. It will show up in the chat.',
    issueBtn: 'Issue a confirmation card',
    openBtn: 'Open this card',
    issueCta: 'Send to buyer',
    acceptCta: 'Accept',
    backChat: 'Not now, back to chat',
    cancelCta: 'Cancel this trade',
    withdrawCta: 'Withdraw this card',
    buyerPayCta: 'I inspected and paid',
    sellerDoneCta: 'I handed over and got paid',
    statusPending: 'Awaiting buyer', statusConfirmed: 'Awaiting hand-over', statusDone: 'Completed', statusCancelled: 'Cancelled',
    orderTitle: 'Order status',
    nextSellerPending: 'Sent to the buyer. You will see a note in the chat once they accept.',
    nextBuyerPending: 'The seller sent you a card. Accept it, then meet at the place and time on it.',
    nextBuyerConfirmed: 'Inspect the item in person, then tap the button below to confirm payment. Do not tap before inspecting.',
    nextSellerConfirmed: 'Wait for the buyer to inspect and pay. Confirm hand-over once you have the money.',
    nextDone: 'Both sides confirmed. This trade is complete.',
    nextWaitSeller: 'You confirmed payment. Waiting for the seller to confirm hand-over.',
    termsPrice: 'Agreed price', termsArea: 'Meeting spot', termsDefects: 'Defects (seller\'s statement)',
    sellerPromise: 'Seller commits: the item matches the description; missing pages, scratches and notes are all stated above.',
    buyerPromise: 'Buyer commits: inspect first, then pay; no renegotiating afterwards, no no-shows.',
    buyerPromiseNote: 'Both promises are written down, so the card binds both sides — not just a disclaimer for the seller.',
    timeline: 'Progress',
    tlIssue: 'Seller issues the card', tlAccept: 'Buyer accepts — now awaiting hand-over', tlBuyer: 'Buyer inspects and pays', tlSeller: 'Seller confirms hand-over — trade complete',
    sysIssue: (who) => `${who} issued a trade confirmation card`,
    sysAccept: 'Buyer accepted — both sides follow the card',
    sysDone: 'Both sides confirmed — trade completed',
    sysCancel: (who) => `${who} cancelled this trade`,
    cardTip: 'The card is its own screen. Back out and the chat is exactly where you left it.',
    whoBuyer: 'Buyer', whoSeller: 'Seller',
    restartBtn: '↺ Reset the whole demo',
    waitBuyerHint: 'Waiting for the buyer. To change terms, withdraw and send a new card.',
    readMark: 'Read', sentMark: 'Sent',
    rules: [
      'Hand over at campus common areas only; never inside dorm buildings.',
      'Describe defects honestly; hidden defects get the listing taken down.',
      'Images are reviewed first, then the post; only then does it go public.',
      'The seller issues the card with price and place; once the buyer accepts, both sides follow it.',
      'The trade completes only when the buyer confirms inspection and payment and the seller confirms hand-over and payment.',
      'Either side can cancel; a cancellation leaves a record in the chat.',
    ],
    about: 'Xianlong is a campus marketplace for second-hand textbooks and dorm items, so they circulate within the same school instead of scattering across dozens of WeChat groups. This page is a clickable H5 mirror; the real product is a native WeChat Mini Program.',
    err: (m) => 'Please fill in: ' + m.join(', '),
    f: { title: 'title', price: 'price', defects: 'defects & condition', photos: 'at least one photo' },
  },
};

let LANG = 'zh';
const state = {
  type: 'ALL', area: 'ALL', q: '', current: 'home', listing: null,
  role: 'buyer', conv: 'c1',
};
let CARD = null; // { status:'pending'|'confirmed'|'done'|'cancelled', priceCent, area, buyerDone, sellerDone, by, cancelledBy }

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
const convById = (id) => CONVS.find((c) => c.id === id) || CONVS[0];
const convListing = (c) => LISTINGS.find((l) => l.id === c.listing) || LISTINGS[0];
const isSeller = () => state.role === 'seller';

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
  $('#me-name').textContent = isSeller() ? t().meSeller : t().meBuyer;
  $('#me-avatar').textContent = isSeller() ? '晴' : '林';
}

function setLang(l) {
  LANG = l;
  applyStatic();
  renderList();
  renderConvs();
  renderMe();
  if (state.current === 'detail' && state.listing) openDetail(state.listing.id, true);
  if (state.current === 'chat') renderChat();
  if (state.current === 'card') renderCard();
}

/* ---------- 路由 ---------- */
function nav(screen) {
  state.current = screen;
  $$('.screen').forEach((el) => { el.hidden = el.dataset.screen !== screen; });
  $$('.tab').forEach((el) => el.classList.toggle('selected', el.dataset.nav === screen));
  $('#viewport').scrollTop = 0;
}

/* ---------- 首页 ---------- */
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
  $('#contact').addEventListener('click', () => {
    state.listing = it;
    state.conv = 'c1';
    CONVS[0].unread = 0;
    renderConvs();
    renderChat();
    nav('chat');
  });
  if (!keepScreen) nav('detail');
}

/* ---------- 消息列表 ---------- */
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
  const c = convById(id);
  c.unread = 0;
  state.conv = c.id;
  state.listing = convListing(c);
  renderConvs();
  renderChat();
  nav('chat');
}

/* ---------- 聊天 + 确认卡入口 ---------- */
function cardStatusLabel() {
  if (!CARD) return '';
  return ({
    pending: t().statusPending, confirmed: t().statusConfirmed,
    done: t().statusDone, cancelled: t().statusCancelled,
  })[CARD.status] || '';
}

function renderChat() {
  const c = convById(state.conv);
  const it = convListing(c);
  $('#chat-title').textContent = LANG === 'en' ? c.nameEn : c.nameZh;
  $('#role-hint').textContent = t().roleHint(state.role);

  // 气泡
  const b = t().bubbles(titleOf(it), areaOf(it));
  let html = b.map((m) => `
    <div class="bub ${m.mine ? 'me' : 'them'}">
      <div class="bub-text">${esc(m.text)}</div>
      <div class="bub-meta">${m.time}${m.mine ? ' · ' + (m.read ? t().readMark : t().sentMark) : ''}</div>
    </div>`).join('');

  // 系统消息 + 卡片气泡
  if (CARD && CARD.status !== 'cancelled') {
    html += `<div class="sys">${esc(t().sysIssue(LANG === 'en' ? 'A-Qing' : '阿晴'))}</div>`;
    html += `
      <button class="card-msg" id="open-card">
        <div class="cm-top">
          <span class="cm-title">${esc(t().cardTitle)}</span>
          <span class="cm-tag ${CARD.status === 'pending' ? 'wait' : ''}">${esc(cardStatusLabel())}</span>
        </div>
        <div class="cm-sub">${esc(titleOf(it))} · ${yuan(CARD.priceCent)} · ${esc(t().area[CARD.area] || CARD.area)}</div>
        <div class="cm-open">${esc(t().openBtn)} →</div>
      </button>`;
    if (CARD.status === 'confirmed') html += `<div class="sys">${esc(t().sysAccept)}</div>`;
    if (CARD.status === 'done') html += `<div class="sys">${esc(t().sysDone)}</div>`;
  }
  if (CARD && CARD.status === 'cancelled') {
    html += `<div class="sys">${esc(t().sysCancel(LANG === 'en' ? (CARD.cancelledBy === 'seller' ? 'A-Qing' : 'You') : (CARD.cancelledBy === 'seller' ? '阿晴' : '你')))}</div>`;
  }

  $('#bubbles').innerHTML = html;
  const openBtn = $('#open-card');
  if (openBtn) openBtn.addEventListener('click', () => { renderCard(); nav('card'); });

  // 角色动作栏
  const acts = [];
  if (!CARD) {
    if (isSeller()) acts.push(`<button class="primary" id="issue">${t().issueBtn}</button>`);
    acts.push(`<p class="hint" style="margin:0">${esc(isSeller() ? t().cardNoneSeller : t().cardNoneBuyer)}</p>`);
  } else if (CARD.status === 'pending') {
    if (isSeller()) {
      acts.push(`<button class="ghost" id="withdraw">${t().withdrawCta}</button>`);
      acts.push(`<p class="hint" style="margin:0">${esc(t().waitBuyerHint)}</p>`);
    } else {
      acts.push(`<button class="primary" id="open-card-2">${t().openBtn}</button>`);
    }
  } else if (CARD.status === 'confirmed') {
    if (isSeller()) {
      acts.push(CARD.sellerDone
        ? `<p class="hint" style="margin:0">${esc(t().whoSeller)} ✓</p>`
        : `<button class="primary" id="sellerDone">${t().sellerDoneCta}</button>`);
    } else {
      acts.push(CARD.buyerDone
        ? `<p class="hint" style="margin:0">${esc(t().whoBuyer)} ✓</p>`
        : `<button class="primary" id="buyerDone">${t().buyerPayCta}</button>`);
    }
    acts.push(`<button class="ghost" id="cancel">${t().cancelCta}</button>`);
  } else if (CARD.status === 'done') {
    acts.push(`<p class="hint" style="margin:0">${esc(t().statusDone)}</p>`);
  } else if (CARD.status === 'cancelled') {
    acts.push(isSeller()
      ? `<button class="primary" id="issue">${t().issueBtn}</button>`
      : `<p class="hint" style="margin:0">${esc(t().statusCancelled)}</p>`);
  }
  $('#chat-actions').innerHTML = acts.join('');

  // 绑定
  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('issue', () => { renderCard(true); nav('card'); });
  on('open-card-2', () => { renderCard(); nav('card'); });
  on('withdraw', () => { CARD.status = 'cancelled'; CARD.cancelledBy = 'seller'; renderChat(); renderConvs(); });
  on('cancel', () => { CARD.status = 'cancelled'; CARD.cancelledBy = state.role; renderChat(); });
  on('buyerDone', () => { CARD.buyerDone = true; if (CARD.sellerDone) CARD.status = 'done'; renderChat(); });
  on('sellerDone', () => { CARD.sellerDone = true; if (CARD.buyerDone) CARD.status = 'done'; renderChat(); });
}

/* ---------- 确认卡（独立一屏） ---------- */
/* 淘宝式"订单状态"：先告诉人现在在哪、下一步该谁动 */
function nextHint(st) {
  if (st === 'done') return t().nextDone;
  if (st === 'cancelled') return t().statusCancelled;
  if (st === 'pending') return isSeller() ? t().nextSellerPending : t().nextBuyerPending;
  if (isSeller()) return CARD.sellerDone ? t().nextDone : t().nextSellerConfirmed;
  if (CARD.buyerDone) return CARD.sellerDone ? t().nextDone : t().nextWaitSeller;
  return t().nextBuyerConfirmed;
}

function renderCard(draft) {
  const it = convListing(convById(state.conv));
  $('#card-back').hidden = false;

  // 无卡 + 卖家 + 草稿：编辑并发出
  if (!CARD && (draft || isSeller())) {
    $('#card-body').innerHTML = `
      <h2 class="page-title">${esc(t().cardTitle)}</h2>
      <p class="hint">${esc(t().cardNoneSeller)}</p>
      <dl class="dl">
        <div class="dl-row"><dt>${t().termsPrice}</dt><dd>${priceOf(it)}（${esc(it.title)}）</dd></div>
        <div class="dl-row"><dt>${t().termsArea}</dt><dd>${esc(areaOf(it))}</dd></div>
      </dl>
      <div class="commit"><span class="k">${esc(t().whoSeller)}</span><span>${esc(t().sellerPromise)}</span></div>
      <div class="commit"><span class="k kb">${esc(t().whoBuyer)}</span><span>${esc(t().buyerPromise)}</span></div>
      <p class="note-soft">${esc(t().buyerPromiseNote)}</p>
      <button class="primary" id="doIssue">${t().issueCta}</button>
      <button class="ghost" id="doBack">${t().backChat}</button>
    `;
    $('#doIssue').addEventListener('click', () => {
      CARD = { status: 'pending', priceCent: it.priceCent, area: it.area, buyerDone: false, sellerDone: false, by: 'seller' };
      renderChat(); renderConvs(); nav('chat');
    });
    $('#doBack').addEventListener('click', () => nav('chat'));
    return;
  }

  if (!CARD) {
    $('#card-body').innerHTML = `
      <h2 class="page-title">${esc(t().cardTitle)}</h2>
      <p class="hint">${esc(t().cardNoneBuyer)}</p>
      <button class="ghost" id="doBack">${t().backChat}</button>`;
    $('#doBack').addEventListener('click', () => nav('chat'));
    return;
  }

  const st = CARD.status;
  const steps = [
    { label: t().tlIssue, ok: true },
    { label: t().tlAccept, ok: st === 'confirmed' || st === 'done' },
    { label: t().tlBuyer, ok: !!CARD.buyerDone },
    { label: t().tlSeller, ok: !!CARD.sellerDone },
  ];

  let body = `
    <h2 class="page-title">${esc(t().cardTitle)}</h2>
    <div class="order-status ${st === 'pending' ? 'wait' : st === 'done' ? 'done' : ''}">
      <div class="os-label">${esc(t().orderTitle)}</div>
      <div class="os-main">${esc(cardStatusLabel())}</div>
      <div class="os-sub">${esc(nextHint(st))}</div>
    </div>
    <div class="card-sub" style="margin-bottom:10px">${esc(titleOf(it))} · ${esc(t().area[CARD.area] || CARD.area)}</div>
    <dl class="dl">
      <div class="dl-row"><dt>${t().termsPrice}</dt><dd><b>${yuan(CARD.priceCent)}</b></dd></div>
      <div class="dl-row"><dt>${t().termsArea}</dt><dd>${esc(t().area[CARD.area] || CARD.area)}</dd></div>
    </dl>
    <h3 class="sec">${t().termsDefects}</h3>
    <p class="hint">${esc(defectsOf(it))}</p>
    <div class="commit"><span class="k">${esc(t().whoSeller)}</span><span>${esc(t().sellerPromise)}</span></div>
    <div class="commit"><span class="k kb">${esc(t().whoBuyer)}</span><span>${esc(t().buyerPromise)}</span></div>
    <p class="note-soft">${esc(t().buyerPromiseNote)}</p>
    <h3 class="sec">${t().timeline}</h3>
    <ul class="steps">
      ${steps.map((s) => `<li class="${s.ok ? 'done' : ''}"><span class="mk">✓</span><span class="step-body">${esc(s.label)}</span></li>`).join('')}
    </ul>
    <p class="note-soft">${esc(t().cardTip)}</p>
  `;

  if (st === 'pending') {
    if (isSeller()) {
      body += `<button class="ghost" id="withdraw2">${t().withdrawCta}</button>`;
    } else {
      body += `<button class="primary" id="doAccept">${t().acceptCta}</button>
               <button class="ghost" id="doBack">${t().backChat}</button>`;
    }
  } else if (st === 'confirmed') {
    if (isSeller()) {
      body += CARD.sellerDone
        ? `<p class="hint">${esc(t().whoSeller)} ✓</p>`
        : `<button class="primary" id="sellerDone2">${t().sellerDoneCta}</button>`;
    } else {
      body += CARD.buyerDone
        ? `<p class="hint">${esc(t().whoBuyer)} ✓</p>`
        : `<button class="primary" id="buyerDone2">${t().buyerPayCta}</button>`;
    }
    body += `<button class="ghost" id="cancel2">${t().cancelCta}</button>`;
  } else if (st === 'done') {
    body += `<p class="hint">${esc(t().statusDone)}</p>`;
  }

  $('#card-body').innerHTML = body;

  const on = (id, fn) => { const el = $('#' + id); if (el) el.addEventListener('click', fn); };
  on('doAccept', () => { CARD.status = 'confirmed'; renderChat(); renderCard(); });
  on('doBack', () => nav('chat'));
  on('withdraw2', () => { CARD.status = 'cancelled'; CARD.cancelledBy = 'seller'; renderChat(); renderCard(); });
  on('cancel2', () => { CARD.status = 'cancelled'; CARD.cancelledBy = state.role; renderChat(); renderCard(); });
  on('buyerDone2', () => { CARD.buyerDone = true; if (CARD.sellerDone) CARD.status = 'done'; renderChat(); renderCard(); });
  on('sellerDone2', () => { CARD.sellerDone = true; if (CARD.buyerDone) CARD.status = 'done'; renderChat(); renderCard(); });
}

/* ---------- 我的 / 身份 ---------- */
function renderMe() {
  $$('#role-tabs .chip').forEach((c) => c.classList.toggle('selected', c.dataset.role === state.role));
  $('#me-name').textContent = isSeller() ? t().meSeller : t().meBuyer;
  $('#me-avatar').textContent = isSeller() ? '晴' : '林';
}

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
  if (b.dataset.nav === 'publish') { $('#pub-form').hidden = false; $('#pub-ok').hidden = true; }
  if (b.dataset.nav === 'me') renderMe();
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

$$('#role-tabs .chip').forEach((c) => c.addEventListener('click', () => {
  state.role = c.dataset.role;
  renderMe();
  if (state.current === 'chat') renderChat();
  if (state.current === 'card') renderCard();
}));

$('#q').addEventListener('input', (e) => { state.q = e.target.value; renderList(); });
$('#card-back').addEventListener('click', () => nav('chat'));
$('#restart').addEventListener('click', () => resetDemo());
$('#lang').addEventListener('click', () => setLang(LANG === 'zh' ? 'en' : 'zh'));

function resetDemo() {
  CARD = null;
  CONVS[0].unread = 1;
  state.role = 'buyer';
  state.conv = 'c1';
  renderConvs();
  renderMe();
  applyStatic();
  nav('home');
}

/* ---------- 启动 ---------- */
applyStatic();
renderList();
renderConvs();
renderMe();
nav('home');
