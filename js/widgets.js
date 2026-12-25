/* Các dạng thao tác. Mỗi widget nhận (q, stage, api) và trả {check()} hoặc tự chấm từng bước.
   api.ready(bool): bật nút Kiểm tra; api.keys(fn): hiện bàn phím số; api.miss(html); api.done(). */
(function () {
  const T = window.T, h = T.h, fmt = T.fmt, W = (T.widgets = {});

  /* ---- Hình minh hoạ dùng chung ---- */
  T.cards = n => { const s = String(n), d = s.length; return `<div class="cards" style="--n:${d}">${[...s].map((x, i) => { const v = 10 ** (d - 1 - i); return `<div class="col p${d - 1 - i}">${Array(+x).fill(`<span>${fmt(v)}</span>`).join('')}</div>`; }).join('')}</div>`; };
  T.note = v => `<span class="note n${v}"><i>${fmt(v)}</i><small>đồng</small></span>`;
  T.bag = b => { const C = { d: ['#d8392b', 'Đ'], x: ['#2b6cb0', 'X'], v: ['#ffc83d', 'V'] }; return `<svg class="bagv" viewBox="0 0 220 170" role="img" aria-label="Túi bóng"><path d="M46 34Q8 90 22 142Q30 164 110 164T198 142Q212 90 174 34Z" fill="#e9dcc3" stroke="#a88a57" stroke-width="4"/><path d="M40 30Q110 8 180 30L172 46Q110 28 48 46Z" fill="#a88a57"/>${b.map((c, i) => { const x = 62 + (i % 4) * 32, y = 138 - Math.floor(i / 4) * 34; return `<circle cx="${x}" cy="${y}" r="15" fill="${C[c][0]}"/><text x="${x}" y="${y + 5}" fill="${c === 'v' ? '#17324d' : '#fff'}">${C[c][1]}</text>`; }).join('')}</svg>`; };
  T.clock = t => {
    const m = t % 60, H = (t / 60) % 12 * 30, a = d => [100 + Math.sin(d * Math.PI / 180), 100 - Math.cos(d * Math.PI / 180)];
    let o = '<circle cx="100" cy="100" r="96" fill="#17324d"/><circle cx="100" cy="100" r="88" fill="#fff"/>';
    for (let i = 0; i < 60; i++) { const s = Math.sin(i * 6 * Math.PI / 180), c = Math.cos(i * 6 * Math.PI / 180), r = i % 5 ? 82 : 78; o += `<path d="M${100 + 86 * s} ${100 - 86 * c}L${100 + r * s} ${100 - r * c}" stroke="#17324d" stroke-width="${i % 5 ? 1 : 3}"/>`; }
    for (let i = 1; i <= 12; i++) o += `<text x="${100 + 66 * Math.sin(i * Math.PI / 6)}" y="${106.500 - 66 * Math.cos(i * Math.PI / 6)}">${i}</text>`;
    return `<svg class="clock" viewBox="0 0 200 200" role="img" aria-label="Mặt đồng hồ">${o}<g class="hh" transform="rotate(${H} 100 100)"><path d="M100 110V58" stroke="#17324d" stroke-width="9" stroke-linecap="round"/></g><g class="mh" transform="rotate(${m * 6} 100 100)"><path d="M100 114V28" stroke="#d8392b" stroke-width="5" stroke-linecap="round"/></g><circle cx="100" cy="100" r="6" fill="#17324d"/></svg>`;
  };

  /* ---- Điền số (một hoặc nhiều ô) ---- */
  W.num = (q, st, api) => {
    if (q.v) { const v = h('div', 'visual', q.v); st.append(v); v.querySelectorAll('.it').forEach(b => (b.onclick = () => { b.classList.toggle('off'); T.sfx('tap'); })); }
    const wrap = h('div', q.table ? 'boxes tab' : 'boxes'), val = q.boxes.map(() => ''); let cur = 0;
    const btn = q.boxes.map((b, i) => {
      const c = h('label', 'bx', b.icon || (b.label ? `<span>${b.label}</span>` : '')), e = h('button', 'num'); e.setAttribute('aria-label', b.name || b.label || 'Ô trả lời');
      e.onclick = () => { cur = i; draw(); }; c.append(e); if (b.unit) c.append(h('span', '', b.unit)); wrap.append(c); return e;
    });
    st.append(wrap);
    const draw = () => { btn.forEach((e, i) => { e.textContent = val[i] ? fmt(val[i]) : ''; e.classList.toggle('cur', i === cur); }); api.ready(val.every(x => x !== '')); };
    api.keys(k => {
      if (k === 'del') { if (!val[cur] && cur) cur--; val[cur] = val[cur].slice(0, -1); }
      else if (k === 'next') { const e = val.indexOf(''); if (e < 0) return false; cur = e; }
      else { const max = Math.max(...q.boxes.map(b => String(b.ans).length)) + 1; if (val[cur].length < Math.min(6, max)) val[cur] = val[cur] === '0' ? k : val[cur] + k; }
      draw();
    });
    draw();
    return { check: () => { const ok = q.boxes.map((b, i) => +val[i] === b.ans); btn.forEach((e, i) => e.classList.toggle('bad', !ok[i])); const f = ok.indexOf(false); if (f >= 0) cur = f; return f < 0; }, retry: () => { btn.forEach((e, i) => { if (e.classList.contains('bad')) { val[i] = ''; e.classList.remove('bad'); } }); draw(); } };
  };

  /* ---- Chọn đáp án ---- */
  W.choice = (q, st, api) => {
    if (q.v) st.append(h('div', 'visual', q.v));
    let sel = -1; const w = h('div', 'opts' + (q.row ? ' row' : '') + (q.col ? ' col1' : '')), bs = q.opts.map((o, i) => { const b = h('button', 'opt', o); b.onclick = () => { sel = i; bs.forEach((x, j) => { x.classList.toggle('sel', j === i); x.setAttribute('aria-pressed', j === i); }); T.sfx('tap'); api.ready(true); }; w.append(b); return b; });
    st.append(w);
    api.hot(k => { if (bs[+k - 1] && !bs[+k - 1].disabled) bs[+k - 1].click(); });
    return { check: () => sel === q.ans, retry: () => { bs[sel].disabled = true; bs[sel].classList.remove('sel'); sel = -1; api.ready(false); } };
  };

  /* ---- Xếp số bằng thẻ hàng ---- */
  W.blocks = (q, st, api) => {
    const nm = ['Chục nghìn', 'Nghìn', 'Trăm', 'Chục', 'Đơn vị'].slice(5 - q.d), g = nm.map(() => 0), box = h('div', 'builder'); box.style.setProperty('--n', q.d);
    const cols = nm.map((t, i) => {
      const p = q.d - 1 - i, c = h('div', 'col p' + p), up = h('button', 'step', '+'), dn = h('button', 'step', '−'), pile = h('div', 'pile'), dg = h('output', 'dg', '0');
      up.setAttribute('aria-label', 'Thêm 1 ' + t); dn.setAttribute('aria-label', 'Bớt 1 ' + t);
      const set = x => { g[i] = Math.max(0, Math.min(9, g[i] + x)); T.sfx('tap'); draw(); };
      up.onclick = () => set(1); dn.onclick = () => set(-1);
      c.append(h('b', 'hd', t), up, pile, dg, dn); box.append(c);
      return () => { pile.innerHTML = Array(g[i]).fill(`<span>${fmt(10 ** p)}</span>`).join(''); dg.textContent = g[i]; dn.disabled = !g[i]; up.disabled = g[i] === 9; };
    });
    const draw = () => { cols.forEach(f => f()); api.ready(g.some(x => x)); };
    st.append(box); draw();
    return { check: () => +g.join('') === q.n, retry() {} };
  };

  /* ---- Sắp thứ tự ---- */
  W.order = (q, st, api) => {
    const top = h('div', 'wagons slots'), bot = h('div', 'opts pool'); let seq = [];
    const bs = q.items.map(n => { const b = h('button', 'opt', fmt(n)); b.onclick = () => { seq.push(n); T.sfx('tap'); draw(); }; bot.append(b); return b; });
    const draw = () => { top.innerHTML = ''; q.items.forEach((_, i) => { const b = h('button', seq[i] == null ? 'miss' : '', seq[i] == null ? String(i + 1) : fmt(seq[i])); b.disabled = seq[i] == null; b.setAttribute('aria-label', seq[i] == null ? 'Toa ' + (i + 1) + ' trống' : 'Bỏ ' + fmt(seq[i])); b.onclick = () => { seq.splice(i, 1); draw(); }; top.append(b); }); bs.forEach((b, i) => (b.disabled = seq.includes(q.items[i]))); api.ready(seq.length === q.items.length); };
    st.append(top, bot); draw();
    return { check: () => seq.every((x, i) => x === q.sorted[i]), retry: () => { let k = 0; while (seq[k] === q.sorted[k]) k++; seq = seq.slice(0, k); draw(); } };
  };

  /* ---- Viết số La Mã ---- */
  W.roman = (q, st, api) => {
    let s = ''; const out = h('output', 'romanout'), row = h('div', 'opts row');
    const draw = () => { out.textContent = s; api.ready(!!s); }, add = c => { if (s.length < 6) s += c; T.sfx('tap'); draw(); }, del = () => { s = s.slice(0, -1); draw(); };
    ['I', 'V', 'X'].forEach(c => { const b = h('button', 'opt roman', c); b.onclick = () => add(c); row.append(b); });
    const d = h('button', 'opt', 'Xoá'); d.onclick = del; row.append(d);
    api.hot(k => { if (/^[ivx]$/i.test(k)) add(k.toUpperCase()); if (k === 'Backspace') del(); });
    st.append(out, row); draw();
    return { check: () => s === T.roman(q.n), retry: () => { s = ''; draw(); } };
  };

  /* ---- Tia số làm tròn ---- */
  W.line = (q, st, api) => {
    let sel; const pct = 10 + 80 * (q.n - q.a) / (q.b - q.a), w = h('div', 'nline', `<div class="rail"></div>${[...Array(11)].map((_, i) => `<i style="left:${10 + i * 8}%" class="${i === 5 ? 'mid' : ''}"></i>`).join('')}<div class="here" style="left:${pct}%"><b>${fmt(q.n)}</b></div><em>vạch giữa<br>${fmt((q.a + q.b) / 2)}</em>`);
    const bs = [q.a, q.b].map((v, i) => { const b = h('button', 'gate' + (i ? ' r' : ''), fmt(v)); b.onclick = () => { sel = v; bs.forEach(x => x.classList.toggle('sel', x === b)); T.sfx('tap'); api.ready(true); }; w.append(b); return b; });
    st.append(w);
    api.hot(k => { if (k === 'ArrowLeft' || k === '1') bs[0].click(); if (k === 'ArrowRight' || k === '2') bs[1].click(); });
    return { check: () => sel === q.ans, retry() { bs.forEach(b => b.classList.remove('sel')); api.ready(false); } };
  };

  /* ---- Kéo hình chữ nhật trên lưới ---- */
  W.grid = (q, st, api) => {
    const cw = 9, ch = 6, g = h('div', 'draw'); let a = [0, 0], b = [0, 0], on = false, down = false;
    const cs = [...Array(cw * ch)].map(() => { const c = h('i'); g.append(c); return c; }), info = h('p', 'dims');
    const box = () => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(a[0] - b[0]) + 1, Math.abs(a[1] - b[1]) + 1];
    const draw = () => { const [x, y, w, k] = box(); cs.forEach((c, i) => { const X = i % cw, Y = Math.floor(i / cw); c.classList.toggle('on', on && X >= x && X < x + w && Y >= y && Y < y + k); }); info.innerHTML = on ? `Hình đang có <b>${w}</b> ô một hàng, <b>${k}</b> hàng` : 'Kéo chéo trên lưới để vẽ hình'; api.ready(on); };
    const at = e => { const r = g.getBoundingClientRect(); return [Math.max(0, Math.min(cw - 1, Math.floor((e.clientX - r.left) / r.width * cw))), Math.max(0, Math.min(ch - 1, Math.floor((e.clientY - r.top) / r.height * ch)))]; };
    g.onpointerdown = e => { down = on = true; a = b = at(e); try { g.setPointerCapture(e.pointerId); } catch (x) { /* sự kiện giả lập */ } draw(); };
    g.onpointermove = e => { if (down) { b = at(e); draw(); } };
    g.onpointerup = g.onpointercancel = () => { down = false; };
    const size = (dw, dk) => { let [x, y, w, k] = on ? box() : [0, 0, 1, 1]; if (on) { w = Math.max(1, Math.min(cw, w + dw)); k = Math.max(1, Math.min(ch, k + dk)); } on = true; x = Math.min(x, cw - w); y = Math.min(y, ch - k); a = [x, y]; b = [x + w - 1, y + k - 1]; T.sfx('tap'); draw(); };
    const row = h('div', 'mini'); [['− ngang', -1, 0], ['+ ngang', 1, 0], ['− dọc', 0, -1], ['+ dọc', 0, 1]].forEach(([t, x, y]) => { const c = h('button', '', t); c.onclick = () => size(x, y); row.append(c); });
    st.append(g, info, row); draw();
    return { check: () => { const [, , w, k] = box(); return q.area ? w * k === q.area : (w + k) * 2 === q.peri; }, retry() {} };
  };

  /* ---- Xoay kim đồng hồ ---- */
  W.clock = (q, st, api) => {
    let t = 0, down = false; const v = h('div', 'visual', T.clock(0)), svg = v.firstChild, hh = svg.querySelector('.hh'), mh = svg.querySelector('.mh'); svg.classList.add('live');
    const draw = () => { hh.setAttribute('transform', `rotate(${t / 2} 100 100)`); mh.setAttribute('transform', `rotate(${t % 60 * 6} 100 100)`); api.ready(true); };
    const move = d => { t = (t + d + 1440) % 720; draw(); };
    const at = e => { const r = svg.getBoundingClientRect(); const m = Math.round((Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180 / Math.PI + 360) % 360 / 6) % 60; let d = m - t % 60; if (d > 30) d -= 60; if (d < -30) d += 60; move(d); };
    svg.onpointerdown = e => { down = true; try { svg.setPointerCapture(e.pointerId); } catch (x) { /* sự kiện giả lập */ } at(e); }; svg.onpointermove = e => { if (down) at(e); }; svg.onpointerup = svg.onpointercancel = () => { down = false; };
    const row = h('div', 'mini'); [['− 1 giờ', -60], ['+ 1 giờ', 60], ['− 5 phút', -5], ['+ 5 phút', 5], ['− 1 phút', -1], ['+ 1 phút', 1]].forEach(([x, d]) => { const b = h('button', '', x); b.onclick = () => { T.sfx('tap'); move(d); }; row.append(b); });
    st.append(v, row); draw();
    return { check: () => t === q.t % 720, retry() {} };
  };

  /* ---- Trả tiền ---- */
  W.money = (q, st, api) => {
    let put = [], show = false; const desk = h('div', 'desk'), tray = h('div', 'notes tray');
    const sum = () => put.reduce((a, b) => a + b, 0);
    const draw = () => { desk.innerHTML = `<p>${show ? `Đã đặt: <b>${fmt(sum())} đồng</b>` : 'Quầy thu tiền (chạm vào tờ tiền để lấy lại)'}</p>`; const w = h('div', 'notes'); put.forEach((n, i) => { const b = h('button', '', T.note(n)); b.setAttribute('aria-label', `Lấy lại tờ ${fmt(n)} đồng`); b.onclick = () => { put.splice(i, 1); draw(); }; w.append(b); }); desk.append(w); api.ready(put.length > 0); };
    q.notes.forEach(n => { const b = h('button', '', T.note(n)); b.setAttribute('aria-label', `Đặt tờ ${fmt(n)} đồng`); b.onclick = () => { if (put.length < 12) { put.push(n); put.sort((x, y) => y - x); T.sfx('tap'); draw(); } }; tray.append(b); });
    st.append(desk, tray); draw();
    return { check: () => sum() === q.n, retry: () => { show = true; draw(); } };
  };

  /* ---- Bỏ bóng vào túi ---- */
  W.bag = (q, st, api) => {
    let b = []; const v = h('div', 'visual'), row = h('div', 'mini');
    const draw = () => { v.innerHTML = T.bag(b); api.ready(b.length >= 3); };
    [['Đỏ', 'd'], ['Xanh', 'x'], ['Vàng', 'v']].forEach(([t, c]) => { const e = h('button', 'ball ' + c, '+ ' + t); e.onclick = () => { if (b.length < 8) b.push(c); T.sfx('tap'); draw(); }; row.append(e); });
    const u = h('button', '', 'Lấy ra'); u.onclick = () => { b.pop(); draw(); }; row.append(u);
    st.append(v, row); draw();
    return { check: () => { const k = b.filter(c => c === q.color).length; return (k === b.length ? 0 : k ? 1 : 2) === q.want; }, retry() {} };
  };

  /* ---- Từng bước: gõ đúng chữ số mới sang bước sau; sai hai lần thì được chỉ cách làm ---- */
  function stepper(steps, api) {
    let i = 0, bad = 0;
    const show = () => { const s = steps[i]; s.el.classList.add('cur'); if (s.enter) s.enter(); api.tip(s.ask); };
    const fill = s => { s.el.textContent = s.ans; s.el.classList.remove('cur', 'bad'); s.el.classList.add('fill'); if (s.after) s.after(); i++; bad = 0; if (i === steps.length) { api.tip(''); api.done(); } else show(); };
    show();
    api.keys(k => {
      const s = steps[i]; if (!s || k === 'del' || k === 'next') return;
      if (+k === s.ans) { T.sfx('tap'); fill(s); return; }
      bad++; api.miss(); s.el.textContent = k; s.el.classList.add('bad');
      if (bad >= 2) { fill(s); api.tip(`<b>Cách làm:</b> ${s.how}.` + (steps[i] ? `<br>${steps[i].ask}` : '')); } else api.tip('Chưa đúng. ' + s.hint);
    }, true);
    return { current: () => steps[i] };
  }

  W.column = (q, st, api) => {
    const A = [...String(q.a)].reverse().map(Number), B = [...String(q.b)].reverse().map(Number), R = [...String(q.r)].reverse().map(Number), n = Math.max(A.length, R.length), g = h('div', 'colcalc'); g.style.setProperty('--n', n + 1);
    const row = (d, cls) => { const o = []; for (let i = n; i >= 0; i--) { const c = h('span', cls, i < d.length ? String(d[i]) : ''); o[i] = c; g.append(c); } return o; };
    const cr = row([], 'carry'); row(A); const b = row(B); b[n].textContent = q.op; b[n].className = 'op'; g.append(h('hr')); const r = row([], 'ans'); r.forEach((c, i) => { if (i >= R.length) c.className = ''; });
    st.append(g);
    const HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn'], steps = []; let c = 0;
    R.forEach((ans, i) => {
      const x = A[i] || 0, y = B[i] || 0, c0 = c; let how, hint, v, last = i === R.length - 1;
      if (q.op === '×' && i >= A.length) { how = `Viết số nhớ ${c0} ra trước`; hint = `Còn số nhớ ${c0}, viết ra hàng cao nhất.`; c = 0; }
      else if (q.op === '+' && i >= Math.max(A.length, B.length)) { how = `Viết số nhớ ${c0}`; hint = 'Còn nhớ 1, viết ra.'; c = 0; }
      else if (q.op === '−') { const s = y + c0, need = x < s; v = need ? x + 10 : x; c = need ? 1 : 0; const p = c0 ? `${y} thêm 1 bằng ${s}; ` : ''; how = p + (need ? `${x} không trừ được ${s}, lấy ${v} trừ ${s} bằng ${ans}, viết ${ans} nhớ 1` : `${x} trừ ${s} bằng ${ans}, viết ${ans}`); hint = (c0 ? `Số trừ thêm 1 (đang nhớ): ${y} + 1 = ${s}. ` : '') + (need ? `${x} bé hơn ${s} nên lấy ${v} − ${s}.` : `Tính ${x} − ${s}.`); }
      else { v = q.op === '+' ? x + y : x * q.b; const t = v + c0; c = Math.floor(t / 10); const w = q.op === '+' ? `${x} cộng ${y}` : `${q.b} nhân ${x}`; how = `${w} bằng ${v}${c0 ? `, thêm ${c0} bằng ${t}` : ''}, viết ${ans}${c ? ` nhớ ${c}` : ''}`; hint = `Tính ${q.op === '+' ? `${x} + ${y}` : `${q.b} × ${x}`}${c0 ? ` rồi thêm ${c0} (đang nhớ)` : ''}, chỉ viết chữ số hàng đơn vị của kết quả.`; }
      const c1 = c;
      steps.push({ el: r[i], ans, hint, how, ask: i < A.length ? `Tính ở hàng <b>${HANG[i]}</b>${c0 ? ` (nhớ ${c0})` : ''}.` : 'Viết số nhớ còn lại.', after: () => { cr[i].textContent = ''; if (c1 && !last) cr[i + 1].textContent = c1; } });
    });
    q.ex = `${fmt(q.a)} ${q.op} ${fmt(q.b)} = <b>${fmt(q.r)}</b>`;
    const s = stepper(steps, api); return { step: s };
  };

  W.longdiv = (q, st, api) => {
    const D = [...String(q.a)].map(Number), n = D.length, d = q.d, g = h('div', 'divcalc'), left = h('div', 'dl'), right = h('div', 'dr'); left.style.setProperty('--n', n);
    let i = D[0] >= d ? 0 : 1, part = i ? D[0] * 10 + D[1] : D[0];
    const top = D.map(x => { const e = h('span', '', x); left.append(e); return e; }); right.append(h('div', 'dv', d)); const qr = h('div', 'qt'); right.append(qr); g.append(left, right); st.append(g);
    const steps = []; let rows = 2; const first = i;
    for (; i < n; i++) {
      const p = part, x = Math.floor(p / d), r = p % d, col = i, row = rows++;
      const e1 = h('span'); qr.append(e1);
      steps.push({ el: e1, ans: x, enter: () => { if (col === first) top.slice(0, first + 1).forEach(t => t.classList.add('hot')); }, ask: `Lấy <b>${p}</b> chia ${d} được mấy?`, hint: `Tìm số nhân với ${d} được gần ${p} nhất mà không vượt quá ${p}.`, how: `${p} chia ${d} được ${x}, viết ${x}` });
      const e2 = h('span'); e2.style.gridArea = `${row}/${col + 1}`; left.append(e2);
      const nx = i + 1 < n ? D[i + 1] : null; let e3; if (nx != null) { e3 = h('span'); e3.style.gridArea = `${row}/${col + 2}`; left.append(e3); }
      steps.push({ el: e2, ans: r, ask: `${x} nhân ${d} bằng ${x * d}. <b>${p} trừ ${x * d}</b> còn mấy?`, hint: `Tính ${p} − ${x * d}.`, how: `${p} trừ ${x * d} bằng ${r}, viết ${r}`, after: () => { top.forEach(t => t.classList.remove('hot')); if (e3) { e3.textContent = nx; e3.classList.add('drop'); } } });
      part = r * 10 + (nx || 0);
    }
    const Q = Math.floor(q.a / d), R = q.a % d; q.ex = `${fmt(q.a)} : ${d} = <b>${fmt(Q)}</b>${R ? ` (dư <b>${R}</b>)` : ''}`;
    return { step: stepper(steps, api) };
  };

  /* ---- Xếp từ, chữ cái hoặc câu theo thứ tự ---- */
  W.arrange = (q, st, api) => {
    const top = h('div', 'line kb' + (q.block ? ' block' : '') + (q.letters ? ' letters' : '')), pool = h('div', 'chips kb' + (q.block ? ' block' : '') + (q.letters ? ' letters' : '')); let seq = [], mix;
    if (q.en || q.letters) [top, pool].forEach(e => { e.lang = 'en'; });
    do mix = T.shuffle(q.tokens); while (mix.join() === q.tokens.join() && new Set(q.tokens).size > 1);
    const bs = mix.map((t, i) => { const b = h('button', 'chip', t); b.onclick = () => { seq.push(i); T.sfx('tap'); draw(); }; pool.append(b); return b; });
    const draw = () => { top.innerHTML = ''; seq.forEach((k, i) => { const b = h('button', 'chip', mix[k]); b.setAttribute('aria-label', 'Bỏ ' + mix[k]); b.onclick = () => { seq.splice(i, 1); draw(); }; top.append(b); }); if (!seq.length) top.append(h('span', 'ghost', 'Chạm vào từng phần theo thứ tự')); bs.forEach((b, i) => (b.disabled = seq.includes(i))); api.ready(seq.length === mix.length); };
    api.hot(k => { if (k === 'Backspace') { seq.pop(); draw(); } });
    st.append(top, pool); draw();
    return { check: () => q.answers.includes(seq.map(i => mix[i]).join(q.sep)), retry: () => { let k = 0; while (k < seq.length && mix[seq[k]] === q.tokens[k]) k++; seq = seq.slice(0, k); draw(); } };
  };

  /* ---- Xếp nhóm: chọn ô cho từng thẻ ---- */
  W.sort = (q, st, api) => {
    const put = q.items.map(() => -1), now = h('div', 'now'), row = h('div', 'groups kb'); let last = -1;
    const draw = () => {
      const i = put.indexOf(-1); now.innerHTML = i < 0 ? '<span class="ghost">Đã xếp xong. Chạm vào thẻ để xếp lại.</span>' : `<span class="chip big1">${q.items[i][0]}</span>`;
      if (q.speakItems && i >= 0 && i !== last) { const b = h('button', 'say', 'Nghe'); b.onclick = () => T.sayEn(q.items[i][0]); if (T.canSpeak('en')) now.append(b); }
      row.innerHTML = ''; q.groups.forEach((g, k) => { const c = h('div', 'grp'), b = h('button', 'opt', g); b.disabled = i < 0; b.onclick = () => { put[i] = k; T.sfx('tap'); draw(); const n = row.children[k].firstChild; if (!n.disabled) n.focus({ preventScroll: true }); }; c.append(b); q.items.forEach((x, j) => { if (put[j] !== k) return; const e = h('button', 'chip', x[0]); e.onclick = () => { put[j] = -1; draw(); }; c.append(e); }); row.append(c); });
      api.ready(i < 0);
    };
    api.hot(k => { const b = row.children[+k - 1]; if (b && !b.firstChild.disabled) b.firstChild.click(); });
    st.append(now, row); draw();
    return { check: () => put.every((x, j) => x === q.items[j][1]), retry: () => { put.forEach((x, j) => { if (x !== q.items[j][1]) put[j] = -1; }); draw(); } };
  };

  /* ---- Nối cặp: tự chấm từng cặp ---- */
  W.match = (q, st, api) => {
    api.self(); const g = h('div', 'pairs kb'), n = q.pairs.length, sel = [null, null], bad = {}; let done = 0;
    const col = [T.shuffle(q.pairs.map((_, i) => i)), T.shuffle(q.pairs.map((_, i) => i))], cs = col.map(() => h('div'));
    const bs = col.map((c, s) => c.map(i => { const b = h('button', 'opt', q.pairs[i][s]); b.dataset.i = i; b.onclick = () => tap(s, i, b); cs[s].append(b); return b; }));
    const clear = () => { bs.flat().forEach(b => b.classList.remove('sel')); sel[0] = sel[1] = null; };
    const tap = (s, i, b) => {
      bs[s].forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel[s] = i; T.sfx('tap');
      if (sel[0] == null || sel[1] == null) return;
      const [l, r] = sel; clear();
      if (l === r) { bs.flat().filter(x => +x.dataset.i === l).forEach(x => { x.disabled = true; x.classList.add('ok', 'c' + done % 4); }); api.tip(''); if (++done === n) api.done(); return; }
      api.miss(); bad[l] = (bad[l] || 0) + 1; api.tip(bad[l] > 1 ? `<b>${q.pairs[l][0]}</b> đi với <b>${q.pairs[l][1]}</b>.` : 'Chưa đúng cặp. ' + q.hint);
    };
    g.append(...cs); st.append(g); return {};
  };
})();
