/* 闲龙 H5 演示镜像 —— 纯前端，无任何网络请求。
   物品/用户/交易均来自 database/seed.ts 的虚构种子，仅用于演示。 */

const LISTINGS = [
  {
    id: 'l1', type: 'TEXTBOOK', title: '微积分教材 · 第八版',
    en: 'Calculus, Early Transcendentals',
    priceCent: 3500, course: 'MAT1001', edition: '第8版',
    defects: '有少量铅笔笔记，无已知缺页',
    area: '上园公共区', tag: '教材', owner: '阿晴 · 开发卖家',
  },
  {
    id: 'l2', type: 'DORM', title: '宿舍阅读台灯',
    en: 'Desk Lamp',
    priceCent: 2800, course: '', edition: '',
    defects: '底座有轻微划痕',
    area: '下园公共区', tag: '宿舍整理', owner: '阿晴 · 开发卖家',
  },
  {
    id: 'l3', type: 'TEXTBOOK', title: '线性代数教材 · 第六版',
    en: 'Linear Algebra',
    priceCent: 4200, course: 'MAT1002', edition: '第6版',
    defects: '封面折痕，内页完整',
    area: '上园公共区', tag: '教材', owner: '阿晴 · 开发卖家',
  },
  {
    id: 'l4', type: 'DORM', title: '收纳篮 · 免费赠送',
    en: 'Storage Basket',
    priceCent: 0, course: '', edition: '',
    defects: '边缘磨损，已清洁',
    area: '下园公共区', tag: '宿舍整理', owner: '阿晴 · 开发卖家',
  },
  {
    id: 'w1', type: 'WANT', title: '求购微积分第八版教材',
    en: 'Wanted: Calculus 8th ed.',
    priceCent: 0, budgetMin: 2000, budgetMax: 5000,
    course: 'MAT1001', edition: '第8版',
    defects: '有笔记可以接受，请如实说明缺页情况',
    area: '下园公共区', tag: '求购', owner: '小周 · 开发买家',
  },
];

const state = { type: 'ALL', area: 'ALL', q: '', current: 'home', listing: null };

/* ---------- 工具 ---------- */
const yuan = (c) => '¥' + (c / 100).toFixed(c % 100 ? 2 : 0);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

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

  $('#list').innerHTML = rows.map((it) => {
    const price = it.type === 'WANT'
      ? `预算 ${yuan(it.budgetMin)}–${yuan(it.budgetMax)}`
      : (it.priceCent === 0 ? '免费赠送' : yuan(it.priceCent));
    return `
      <button class="card" data-id="${it.id}">
        <div class="card-top">
          <div class="card-title">${esc(it.title)}</div>
          <div class="price">${price}</div>
        </div>
        <div class="card-sub">${esc(it.en)}${it.course ? ' · ' + it.course : ''}</div>
        <div class="tags">
          <span class="tag ${it.type === 'WANT' ? 'want' : ''}">${esc(it.tag)}</span>
          <span class="tag">${esc(it.area)}</span>
          ${it.edition ? `<span class="tag">${esc(it.edition)}</span>` : ''}
        </div>
      </button>`;
  }).join('');

  $('#empty').hidden = rows.length > 0;
  $$('#list .card').forEach((b) => b.addEventListener('click', () => openDetail(b.dataset.id)));
}

function openDetail(id) {
  const it = LISTINGS.find((x) => x.id === id);
  if (!it) return;
  state.listing = it;
  const price = it.type === 'WANT'
    ? `预算 ${yuan(it.budgetMin)}–${yuan(it.budgetMax)}`
    : (it.priceCent === 0 ? '免费赠送' : yuan(it.priceCent));

  $('#detail-body').innerHTML = `
    <div class="card-top" style="margin-top:6px">
      <div>
        <div class="card-title" style="font-size:17px">${esc(it.title)}</div>
        <div class="card-sub">${esc(it.en)}</div>
      </div>
      <div class="price" style="font-size:17px">${price}</div>
    </div>

    <dl class="dl">
      <div class="dl-row"><dt>类别</dt><dd>${it.type === 'WANT' ? '求购' : it.type === 'TEXTBOOK' ? '教材' : '宿舍用品'}</dd></div>
      <div class="dl-row"><dt>课程代码</dt><dd>${it.course || '—'}</dd></div>
      <div class="dl-row"><dt>版次</dt><dd>${it.edition || '—'}</dd></div>
      <div class="dl-row"><dt>交接区域</dt><dd>${esc(it.area)}</dd></div>
      <div class="dl-row"><dt>发布者</dt><dd>${esc(it.owner)}</dd></div>
      <div class="dl-row"><dt>审核状态</dt><dd>已通过（图片 + 发布双审）</dd></div>
    </dl>

    <h3 class="sec">瑕疵与成色</h3>
    <p class="hint">${esc(it.defects)}</p>

    <h3 class="sec">交易规则</h3>
    <p class="hint">确认卡锁定当前版本与价格，之后改价会生成新版本、需双方重确认。线下当面验货后再付款。</p>

    <button class="primary" id="contact">${it.type === 'WANT' ? '我有这本，联系 TA' : '联系卖家'}</button>
  `;
  $('#contact').addEventListener('click', () => { nav('chat'); setTrade(0); });
  nav('detail');
}

/* ---------- 交易流程 ---------- */
const STEPS = ['卖家生成确认卡', '买家接受并预约', '买家确认收到并付款', '卖家确认交付并收款'];
let tradeStep = 0;

function setTrade(step) {
  tradeStep = step;
  const it = state.listing || LISTINGS[0];
  $('#chat-title').textContent = it.owner;
  $('#bubbles').innerHTML = `
    <div class="bub them">你好，${esc(it.title)}还在的，可以面交。</div>
    <div class="bub me">可以约在${esc(it.area)}吗？我先看看有没有缺页。</div>
    <div class="bub them">没问题，我按实际成色说明，不隐瞒。</div>`;

  const done = (i) => (i < tradeStep ? 'done' : '');
  const btn = [
    '生成确认卡', '接受并预约', '确认收到并付款', '卖家确认交付并收款', '已完成',
  ][tradeStep];

  $('#trade-box').innerHTML = `
    <h4>交易确认卡 · 版本 v1</h4>
    <div class="card-sub" style="margin-bottom:10px">
      ${esc(it.title)} · ${it.type === 'WANT' ? '求购' : (it.priceCent === 0 ? '免费赠送' : yuan(it.priceCent))} · ${esc(it.area)}
    </div>
    <ul class="steps">
      ${STEPS.map((s, i) => `<li class="${done(i)}"><span class="mk">✓</span><span>${s}</span></li>`).join('')}
    </ul>
    <button class="primary" id="trade-next" ${tradeStep > 3 ? 'disabled' : ''}>${btn}</button>
    <p class="hint" style="margin-bottom:0">${tradeStep >= 4 ? '交易已完成。任一方可提交投诉，后台指派客服处理。' : '每一步都会留痕，任一方可提交投诉并申请复核。'}</p>
  `;

  const next = $('#trade-next');
  if (next && tradeStep <= 3) {
    next.addEventListener('click', () => setTrade(tradeStep + 1));
  }
}

/* ---------- 发布表单 ---------- */
$('#pub-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const err = $('#pub-err');
  const need = ['title', 'price', 'defects'];
  const miss = need.filter((k) => !String(f.get(k) || '').trim());
  if (miss.length) {
    err.hidden = false;
    err.textContent = '请填写：' + miss.map((m) => ({ title: '标题', price: '价格', defects: '瑕疵与成色' }[m])).join('、');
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

$$('[data-open-chat]').forEach((b) => b.addEventListener('click', () => {
  state.listing = LISTINGS[0];
  nav('chat');
  setTrade(1);
}));

/* ---------- 启动 ---------- */
renderList();
nav('home');
