/* Mã chuyển máy: gói số sao từng bài + cờ "nên ôn lại" + kỷ lục thành chuỗi ngắn, kèm 15 bit kiểm tra.
   Đây là mã hoá để rút gọn và chống gõ nhầm, KHÔNG phải mã hoá bảo mật.
   Mã phụ thuộc thứ tự bài trong khoá học: đừng đổi thứ tự/số bài mà không đổi course.code. */
(function () {
  const T = window.T, A = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', MAXB = 4095;
  const lessons = c => c.stations.flatMap(s => s.lessons);
  T.isWeak = r => (r.total ? r.first / r.total < 0.7 : !!r.weak);
  const sum = (v, c) => { let h = 2166136261; for (const x of c.code + v.toString(36)) h = Math.imul(h ^ x.charCodeAt(0), 16777619) >>> 0; return BigInt((h ^ (h >>> 15)) & 32767); };
  T.hasData = c => T.save.best(c) > 0 || lessons(c).some(l => T.save.lesson(l.id).stars);
  T.makeCode = c => {
    let v = 0n;
    for (const l of lessons(c).reverse()) { const r = T.save.lesson(l.id); v = v * 7n + BigInt(r.stars ? r.stars + (T.isWeak(r) ? 3 : 0) : 0); }
    v = v * 4096n + BigInt(Math.min(MAXB, Math.floor(T.save.best(c) / 5)));
    let n = (v << 15n) | sum(v, c), o = '';
    do { o = A[Number(n & 31n)] + o; n >>= 5n; } while (n);
    return (c.code + o).match(/.{1,4}/g).join('-');
  };
  /* Trả về {items, best, done, stars} hoặc null nếu mã sai. */
  T.readCode = (text, c) => {
    const s = text.toUpperCase().replace(/[\s\-–—]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    if (s.length < 4 || s.length > 40 || s[0] !== c.code) return null;
    let n = 0n; for (const x of s.slice(1)) { const i = A.indexOf(x); if (i < 0) return null; n = n * 32n + BigInt(i); }
    let v = n >> 15n; if ((n & 32767n) !== sum(v, c)) return null;
    const best = Number(v % 4096n) * 5, items = []; v /= 4096n;
    for (const l of lessons(c)) { const k = Number(v % 7n); v /= 7n; if (k) items.push({ id: l.id, stars: k > 3 ? k - 3 : k, weak: k > 3 }); }
    return v ? null : { course: c, items, best, done: items.length, stars: items.reduce((a, x) => a + x.stars, 0) };
  };
  T.readAny = (text, list) => list.reduce((r, c) => r || T.readCode(text, c), null);
  /* Gộp: giữ số sao cao hơn, không xoá kết quả đang có. */
  T.applyCode = d => {
    const D = T.save.data;
    d.items.forEach(x => { const r = T.save.lesson(x.id); D.lessons[x.id] = Object.assign({}, r, { stars: Math.max(r.stars, x.stars) }, r.stars ? {} : { weak: x.weak }); });
    T.save.setBest(d.course, Math.max(T.save.best(d.course), d.best)); T.save.write();
  };
  T.transferUI = (box, list, after) => {
    const h = T.h, w = h('section', 'xfer', '<h3>Chuyển sang máy khác</h3>');
    const mine = list.filter(T.hasData);
    if (mine.length) w.append(h('p', '', `Mã của máy này${mine.length > 1 ? ', mỗi môn một mã' : ''} (học thêm bài thì mã sẽ đổi, hãy lấy mã mới):`));
    mine.forEach(c => {
      const code = T.makeCode(c), out = h('output', 'code', code), cp = h('button', 'alt', 'Chép mã');
      cp.onclick = async () => {
        let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch (e) { const g = getSelection(), r = document.createRange(); r.selectNodeContents(out); g.removeAllRanges(); g.addRange(r); try { ok = document.execCommand('copy'); } catch (z) { /* người dùng tự chép */ } }
        cp.textContent = ok ? 'Đã chép' : 'Hãy chép tay mã này';
      };
      const row = h('div', 'cr'); row.append(h('b', 'cs', `${c.subject} ${c.grade}`), out, cp); w.append(row);
    });
    const id = 'codeIn', row = h('form', 'cr'), i = h('input'), b = h('button', 'main', 'Khôi phục'), msg = h('p', 'cm'); msg.setAttribute('role', 'status');
    Object.assign(i, { id, autocomplete: 'off', spellcheck: false, placeholder: 'Ví dụ: 3XXX-XXXX-XXXX' }); i.setAttribute('autocapitalize', 'characters'); b.type = 'submit';
    let d = null; i.oninput = () => { d = null; b.textContent = 'Khôi phục'; msg.textContent = ''; };
    row.onsubmit = e => {
      e.preventDefault();
      if (!d) { d = T.readAny(i.value, list); msg.className = 'cm' + (d ? '' : ' warn'); if (!d) { msg.textContent = 'Mã chưa đúng. Hãy so lại từng nhóm 4 ký tự.'; return; } msg.textContent = `Mã môn ${d.course.subject} lớp ${d.course.grade} có ${d.done} bài đã học, ${d.stars} sao. Kết quả sẽ được gộp vào máy này, không xoá bài đã có.`; b.textContent = 'Đồng ý, gộp vào'; return; }
      T.applyCode(d); after(d);
    };
    const lb = h('label', '', 'Nhập mã từ máy khác (từng mã một):'); lb.htmlFor = id; row.append(i, b); w.append(lb, row, msg); box.append(w);
  };
})();
