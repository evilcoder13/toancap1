/* Điều hướng: bản đồ ga → bài học → kết quả; sổ tem; góc phụ huynh. */
(function () {
  const T = window.T, h = T.h, $ = s => document.querySelector(s), S = T.save, courses = Object.values(T.courses);
  let course = T.courses[S.data.course] || courses[0];
  const flat = c => c.stations.flatMap(s => s.lessons.map(l => ({ s, l })));
  let all = flat(course);
  const name = l => `${l.k || 'Bài'} ${l.n}`;
  const doneStation = s => s.lessons.every(l => S.lesson(l.id).stars > 0);
  const nextUp = () => all.find(x => !S.lesson(x.l.id).stars) || all[all.length - 1];
  let cur = nextUp().s, key = null, hot = null, primary = null, session = 0;

  T.screen = id => { ['map', 'play', 'express'].forEach(x => ($('#' + x).hidden = x !== id)); $('#top').hidden = id !== 'map'; key = hot = primary = null; session++; if (window.speechSynthesis) speechSynthesis.cancel(); if (id === 'map') drawMap(); window.scrollTo(0, 0); };

  function setCourse(c) { course = c; all = flat(c); cur = nextUp().s; S.data.course = c.id; S.write(); }

  /* ---------- Bản đồ ---------- */
  const P = [[90, 44], [275, 115], [130, 187], [100, 259], [275, 331], [310, 402], [140, 474], [100, 546], [285, 616]];
  function railPath() { let d = `M${P[0]}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; } return d; }
  function drawMap() {
    const nav = $('#subjects'); nav.innerHTML = ''; grades(); courses.filter(c => c.grade === course.grade).forEach(c => { const b = h('button', c === course ? 'on' : '', c.subject); b.setAttribute('aria-pressed', c === course); b.onclick = () => { T.sfx('tap'); setCourse(c); $('#map').classList.remove('open'); drawMap(); }; nav.append(b); });
    const d = railPath(), tr = [[40, 130], [345, 50], [350, 185], [40, 350], [215, 262], [240, 545], [360, 500], [50, 610], [350, 300], [45, 460]];
    const box = $('#rail'); box.innerHTML = `<svg viewBox="0 0 400 660" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="660" fill="#a8d48b"/><path d="M0 90Q120 60 200 130T400 120V0H0Z" fill="#b9de9d"/><path d="M400 215Q290 190 230 250T60 330T0 400V440Q60 400 110 380T270 280T400 250Z" fill="#7cc4d6"/><path d="M0 500Q130 470 230 540T400 540V660H0Z" fill="#97c878"/><path d="${d}" fill="none" stroke="#8a6a48" stroke-width="17" stroke-dasharray="5 7"/><path d="${d}" fill="none" stroke="#17324d" stroke-width="9"/><path d="${d}" fill="none" stroke="#b9de9d" stroke-width="5"/>${tr.map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-2" y="-12" width="4" height="12" fill="#7b5233"/><circle cy="-20" r="12" fill="#3b9a5f"/></g>`).join('')}</svg>`;
    course.stations.forEach((s, i) => {
      const n = s.lessons.filter(l => S.lesson(l.id).stars).length, b = h('button', 'node' + (s === cur ? ' cur' : '') + (n === s.lessons.length ? ' full' : ''), `<span class="pic">${T.scene(s.id)}</span><span class="sign">${s.name}<small>${n}/${s.lessons.length} bài</small></span>`);
      b.style.left = P[i][0] / 4 + '%'; b.style.top = P[i][1] / 6.6 + '%'; if (P[i][0] > 200) b.classList.add('flip');
      b.setAttribute('aria-label', `Ga ${s.name}: ${s.topic}, xong ${n} trên ${s.lessons.length} bài`);
      b.onclick = () => { cur = s; T.sfx('tap'); drawMap(); $('#map').classList.add('open'); window.scrollTo(0, 0); }; box.append(b);
    });
    drawDetail();
    const snd = $('#bSound'), on = S.data.sound; snd.innerHTML = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="${on ? 'M16 8.500q3 3.500 0 7M18.500 6q5 6 0 12' : 'M16 9l6 6M22 9l-6 6'}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`; snd.setAttribute('aria-label', on ? 'Tắt tiếng' : 'Bật tiếng'); snd.title = on ? 'Tắt tiếng' : 'Bật tiếng';
  }
  function drawDetail() {
    const d = $('#detail'), nx = nextUp(); d.innerHTML = '';
    const back = h('button', 'back', '← Bản đồ'); back.onclick = () => { $('#map').classList.remove('open'); };
    const hero = h('div', 'hero', T.scene(cur.id) + `<div class="plate">Ga ${cur.name}</div>` + T.train(Math.min(5, course.stations.filter(doneStation).length + 1)));
    const list = h('div', 'tickets');
    cur.lessons.forEach(l => { const r = S.lesson(l.id), b = h('button', 'ticket' + (l === nx.l ? ' next' : ''), `<span class="no"><small>${l.k || 'Bài'}</small>${l.n}</span><span class="tt">${l.t}</span>${T.stars(r.stars)}`); b.onclick = () => start(cur, l); list.append(b); });
    const foot = h('div', 'foot'), go = h('button', 'main', `Học tiếp: ${name(nx.l)}`), ex = h('button', 'alt', `Tốc hành${S.best(course) ? ` · kỷ lục ${S.best(course)}` : ''}`);
    go.onclick = () => { cur = nx.s; start(nx.s, nx.l); }; ex.onclick = () => T.express(course);
    foot.append(go, ex); hero.append(foot); d.append(back, hero, h('h2', '', cur.topic), list);
    const mb = $('.mapbox'); mb.querySelectorAll('.foot').forEach(x => x.remove()); const f2 = foot.cloneNode(true); f2.children[0].onclick = go.onclick; f2.children[1].onclick = ex.onclick; mb.append(f2);
  }

  /* ---------- Bài học ---------- */
  function start(st, l) {
    T.screen('play'); T.sfx('horn');
    const review = /^(Luyện tập|Ôn tập)/.test(l.t), src = review ? T.shuffle(l.g) : l.g, q0 = [...Array(8)].map((_, i) => ({ g: src[i % src.length], lv: i / 7 }));
    const g = { st, l, queue: q0, i: 0, first: 0, extra: 0 }, me = session, el = $('#play');
    el.innerHTML = `<div class="bar"><button type="button" class="exit">Rời tàu</button><b>${name(l)}. ${l.t}</b><button type="button" class="scr"${course.scratch ? '' : ' hidden'}>Nháp</button></div><div class="strip"><div class="pan">${T.scene(st.id)}${T.scene(st.id, 'flipx')}</div><div class="track"></div>${T.train(2)}<span class="cnt"></span></div><div class="work"><section class="q"><div class="ph"><h2></h2></div><div class="stage"></div><p class="tip" aria-live="polite"></p></section><section class="pad"><div class="keys"></div><button type="button" class="main chk">Kiểm tra</button></section></div><div class="fb" role="status" hidden></div>`;
    el.querySelector('.exit').onclick = () => T.screen('map');
    el.querySelector('.scr').onclick = () => scratch(el.querySelector('.ph h2').innerHTML);
    ask(g, el, me);
  }
  function ask(g, el, me) {
    const it = g.queue[g.i], fails = [0], q = it.g(it.lv), stage = el.querySelector('.stage'), tip = el.querySelector('.tip'), keys = el.querySelector('.keys'), chk = el.querySelector('.chk'), fb = el.querySelector('.fb'), head = el.querySelector('.ph h2');
    if (window.speechSynthesis) speechSynthesis.cancel();
    T.q = q; stage.className = 'stage t-' + q.type; stage.innerHTML = keys.innerHTML = tip.innerHTML = ''; fb.hidden = true; key = hot = null; head.innerHTML = q.p; chk.hidden = false; chk.disabled = true; keys.hidden = true;
    el.querySelectorAll('.say').forEach(x => x.remove()); if (q.say && T.canSpeak('en')) { const b = h('button', 'say', 'Nghe'); b.onclick = () => T.sayEn(q.say); el.querySelector('.ph').append(b); if (q.auto) T.sayEn(q.say); } else if (course.grade < 6 && T.canSpeak()) { const b = h('button', 'say', 'Đọc đề'); b.onclick = () => T.speak(q.p); el.querySelector('.ph').append(b); }
    const go = () => { const f = g.i / g.queue.length; el.querySelector('.strip .train').style.left = `calc(${f} * (100% - var(--tw)))`; el.querySelector('.cnt').textContent = `Câu ${g.i + 1}/${g.queue.length}`; }; go();
    let over = false;
    const sheet = (cls, title, body, btn, fn) => { fb.className = 'fb ' + cls; fb.innerHTML = `<div><strong>${title}</strong><p>${body}</p></div>`; const b = h('button', 'main', btn); fb.append(b); fb.hidden = false; const f = () => { if (me !== session) return; primary = null; fb.hidden = true; fn(); }; b.onclick = f; primary = f; b.focus({ preventScroll: true }); };
    const next = () => { g.i++; g.i < g.queue.length ? ask(g, el, me) : result(g, el); };
    const end = ok => {
      if (over) return; over = true; key = hot = null;
      if (ok && !fails[0]) { if (!it.again) g.first++; }
      else if (!it.again && g.extra < 2 && fails[0] > 1) { g.extra++; g.queue.push({ g: it.g, lv: it.lv, again: true }); }
      g.i++; go(); g.i--; el.querySelector('.cnt').textContent = `Câu ${g.i + 1}/${g.queue.length}`;
      T.sfx(ok ? 'ok' : 'no'); if (q.after && S.data.sound) T.sayEn(q.after);
      sheet(ok ? 'ok' : 'show', ok ? T.pick(fails[0] ? ['Sửa đúng rồi!', 'Em đã làm được!'] : ['Chính xác!', 'Đúng rồi!', 'Tàu tiến lên!', 'Giỏi lắm!']) : 'Cùng xem cách làm nhé', q.ex || '', 'Đi tiếp', next);
    };
    const api = {
      ready: v => { chk.disabled = !v; },
      hot: f => { hot = f; },
      tip: x => { tip.innerHTML = x || ''; },
      miss: () => { fails[0]++; T.sfx('no'); },
      done: () => end(true),
      self: () => { chk.hidden = true; },
      keys: (f, steps) => {
        key = f; keys.hidden = false; chk.hidden = !!steps; keys.classList.toggle('steps', !!steps);
        ['1', '2', '3', '4', '5', '6', '7', '8', '9', ...(steps ? ['', '0'] : ['del', '0', q.boxes.length > 1 ? 'next' : ''])].forEach(k => { const b = h('button', k ? '' : 'nil', k === 'del' ? 'Xoá' : k === 'next' ? 'Ô sau' : k); if (!k) { b.disabled = true; b.setAttribute('aria-hidden', 'true'); } b.onclick = () => { if (key) { if (!steps) T.sfx('tap'); key(k); } }; keys.append(b); });
      }
    };
    const w = T.widgets[q.type](q, stage, api); T.cur = w;
    chk.onclick = () => {
      if (chk.disabled || over || !fb.hidden) return;
      if (w.check()) return end(true);
      fails[0]++;
      if (fails[0] >= 2) return end(false);
      T.sfx('no'); sheet('hint', 'Chưa đúng, thử lại nhé!', q.hint || '', 'Thử lại', () => { tip.innerHTML = '<b>Gợi ý:</b> ' + q.hint; w.retry(); });
    };
  }
  function result(g, el) {
    const total = 8, r = g.first / total, stars = r >= .875 ? 3 : r >= .6 ? 2 : 1, before = doneStation(g.st);
    S.finish(g.l.id, stars, g.first, total); key = hot = null; T.q = null; T.sfx('horn');
    const stamp = !before && doneStation(g.st), i = all.findIndex(x => x.l === g.l), nx = all[i + 1];
    el.innerHTML = `<div class="result"><div class="hero">${T.scene(g.st.id)}<div class="plate">Ga ${g.st.name}</div>${T.train(3)}</div><h2>Hoàn thành ${name(g.l)}</h2>${T.stars(stars)}<p>Em làm đúng ngay lần đầu <b>${g.first}/${total}</b> câu.${stars < 3 ? ' Đúng từ 7 câu trở lên sẽ được 3 sao.' : ''}</p>${stamp ? `<div class="got">${stampHTML(g.st, true)}<p>Em nhận được tem <b>Ga ${g.st.name}</b>!</p></div>` : ''}${S.failed ? '<p class="warn">Trình duyệt không cho lưu tiến độ trên máy này.</p>' : ''}<div class="foot"></div></div>`;
    const f = el.querySelector('.foot'), add = (c, t, fn) => { const b = h('button', c, t); b.onclick = fn; f.append(b); return b; };
    primary = null; const go = nx ? () => { cur = nx.s; start(nx.s, nx.l); } : () => T.screen('map');
    add('main', nx ? nx.l.n === g.l.n ? 'Bài tiếp theo' : `Tiếp theo: ${name(nx.l)}` : 'Về bản đồ', go).focus({ preventScroll: true }); add('alt', 'Làm lại bài này', () => start(g.st, g.l)); if (nx) add('alt', 'Về bản đồ', () => T.screen('map'));
  }

  /* ---------- Hộp thoại ---------- */
  const dlg = $('#dlg');
  T.dialog = (title, body) => { dlg.innerHTML = `<div class="dh"><h2>${title}</h2><button type="button" class="alt">Đóng</button></div>`; dlg.querySelector('button').onclick = () => dlg.close(); const b = h('div', 'db', body); dlg.append(b); if (!dlg.open) dlg.showModal(); return b; };
  const stampHTML = (s, on) => `<div class="stamp${on ? '' : ' off'}"><span>${T.scene(s.id)}</span><b>${s.name}</b></div>`;
  $('#bStamp').onclick = () => { const n = course.stations.filter(doneStation).length; T.dialog(`Sổ tem môn ${course.subject} lớp ${course.grade}`, `<p>Học xong tất cả các bài của một ga để nhận tem. Em đã có <b>${n}/${course.stations.length}</b> tem.</p><div class="stamps">${course.stations.map(s => stampHTML(s, doneStation(s))).join('')}</div>`); };
  $('#bAdult').onclick = () => {
    const rowsOf = c => flat(c).filter(x => S.lesson(x.l.id).stars).map(x => { const r = S.lesson(x.l.id), k = T.isWeak(r), p = r.total ? Math.round(100 * r.first / r.total) + '%' : 'Học ở máy khác'; return `<tr class="${k ? 'weak' : ''}"><td>${name(x.l)}. ${x.l.t}</td><td>${r.plays || '–'}</td><td>${p}${k ? '<br><small>nên ôn lại</small>' : ''}</td></tr>`; }).join(''), tabs = courses.map(c => [c, rowsOf(c)]).filter(x => x[1]), rows = tabs.length;
    const b = T.dialog('Góc phụ huynh, thầy cô', `<p>${course.note} Mọi bài đều mở sẵn để học theo tiến độ trên lớp. Kết quả chỉ lưu trên trình duyệt này.</p>${rows ? tabs.map(([c, r]) => `<h3>${c.subject} lớp ${c.grade}</h3><table class="data rep"><tr><th>Bài đã học</th><th>Số lượt</th><th>Đúng ngay lần đầu</th></tr>${r}</table>`).join('') : '<p><b>Chưa có bài nào được hoàn thành.</b></p>'}`);
    T.transferUI(b, courses, d => { dlg.close(); setCourse(d.course); drawMap(); T.sfx('ok'); T.dialog('Đã khôi phục', `<p>Đã gộp <b>${d.done} bài ${d.course.subject} lớp ${d.course.grade}</b>, <b>${d.stars} sao</b> vào máy này.</p>${S.failed ? '<p class="warn">Trình duyệt không cho lưu trên máy này, đóng trang sẽ mất kết quả.</p>' : ''}`); });
    if (rows) { const x = h('button', 'danger', 'Xoá toàn bộ kết quả'); let sure = false; x.onclick = () => { if (!sure) { sure = true; x.textContent = 'Bấm lần nữa để xoá hẳn'; return; } S.reset(); dlg.close(); cur = nextUp().s; drawMap(); }; b.append(x); }
  };
  $('#bContact').onclick = () => T.dialog('Liên hệ', `<p>Bạn thấy câu hỏi nào chưa đúng, lời văn khó hiểu, hay muốn góp ý thêm bài, cứ viết cho tác giả.</p>
    <dl><dt>Email</dt><dd><a href="mailto:daomanhthang1986@gmail.com">daomanhthang1986@gmail.com</a></dd><dt>Điện thoại</dt><dd><a href="tel:+84989993597">0989 993 597</a></dd></dl>
    <section class="cafe"><div><h3>Mời tác giả ly cà phê</h3><p>Phần này dành cho người lớn. Trò chơi miễn phí và không có quảng cáo. Nếu Tàu Tri Thức giúp được bé nhà mình và bạn thấy vui lòng, có thể mời tác giả một ly cà phê.</p><p>Không mời cũng không sao. Bé ghé chơi là quý rồi.</p>
    <dl><dt>PayPal</dt><dd><a href="https://paypal.me/evilcoder13" target="_blank" rel="noopener noreferrer">paypal.me/evilcoder13</a></dd><dt>MoMo hoặc chuyển khoản nhanh</dt><dd>0989 993 597</dd></dl></div>
    <img src="img/momo-qr.png" width="303" height="324" alt="Mã QR MoMo và VietQR để chuyển khoản cho tác giả"></section>`);
  $('#bSound').onclick = () => { S.data.sound = !S.data.sound; S.write(); T.sfx('tap'); drawMap(); };
/* Các lớp có nội dung bấm vào là chuyển; lớp chưa có thì báo đang xây dựng. */
  function grades() {
    const nav = $('#grades'), has = [...new Set(courses.map(c => c.grade))]; nav.innerHTML = '';
    [...new Set([1, 2, 3, 4, 5, ...has])].sort((a, b) => a - b).forEach(n => {
      const on = n === course.grade, b = h('button', on ? 'on' : has.includes(n) ? '' : 'soon', `Lớp ${n}`); if (on) b.setAttribute('aria-current', 'true');
      b.onclick = () => {
        if (on) return;
        if (has.includes(n)) { T.sfx('tap'); setCourse(courses.find(c => c.grade === n)); $('#map').classList.remove('open'); drawMap(); return; }
        T.dialog(`Lớp ${n}`, `<p>Tuyến tàu Lớp ${n} đang được xây dựng. Hiện nay có:</p><ul>${has.map(k => `<li><b>Lớp ${k}, học kỳ 2:</b> ${courses.filter(c => c.grade === k).map(c => c.subject).join(', ')}</li>`).join('')}</ul>`);
      };
      nav.append(b);
    });
  }

  function scratch(q) {
    const b = T.dialog('Giấy nháp', `<p>${q}</p><canvas></canvas>`), c = b.querySelector('canvas'), x = c.getContext('2d'), r = c.getBoundingClientRect(), k = window.devicePixelRatio || 1; c.width = r.width * k; c.height = r.height * k; x.scale(k, k); x.lineWidth = 3; x.lineCap = 'round'; x.strokeStyle = '#17324d';
    let l = null; const at = e => { const z = c.getBoundingClientRect(); return [e.clientX - z.left, e.clientY - z.top]; };
    c.onpointerdown = e => { l = at(e); try { c.setPointerCapture(e.pointerId); } catch (z) { /* sự kiện giả lập */ } }; c.onpointermove = e => { if (!l) return; const p = at(e); x.beginPath(); x.moveTo(...l); x.lineTo(...p); x.stroke(); l = p; }; c.onpointerup = c.onpointercancel = () => { l = null; };
    const w = h('button', 'alt', 'Tẩy hết'); w.onclick = () => x.clearRect(0, 0, c.width, c.height); b.append(w);
  }

  document.addEventListener('keydown', e => {
    if (dlg.open || $('#play').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const btn = document.activeElement && document.activeElement.tagName === 'BUTTON';
    if (e.key === 'Enter') { if (primary) { e.preventDefault(); primary(); return; } const c = $('.chk'); if (c && !c.hidden && !(btn && document.activeElement.closest('.stage .mini,.stage .builder,.tray,.bar,.pool,.kb'))) { e.preventDefault(); if (key && key('next') !== false && c.disabled) return; c.click(); } return; }
    if (primary) return;
    if (key) { if (/^\d$/.test(e.key)) key(e.key); else if (e.key === 'Backspace') key('del'); } else if (hot) hot(e.key);
  });
  T.screen('map');
})();
