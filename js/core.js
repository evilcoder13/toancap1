/* Tiện ích chung: ngẫu nhiên, định dạng và đọc số tiếng Việt, lưu tiến độ, âm thanh. */
(function () {
  const T = (window.T = window.T || {});
  const seed = new URLSearchParams(location.search).get('seed');
  let s = seed ? Number(seed) >>> 0 : 0;
  T.rnd = seed
    ? () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    : Math.random;
  T.ri = (a, b) => a + Math.floor(T.rnd() * (b - a + 1));
  T.pick = a => a[T.ri(0, a.length - 1)];
  T.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = T.ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  T.fmt = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

  const D = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function two(n, linh) { // đọc hai chữ số cuối
    const c = Math.floor(n / 10), d = n % 10;
    if (c === 0) return d === 0 ? '' : (linh ? 'linh ' : '') + D[d];
    if (c === 1) return 'mười' + (d === 0 ? '' : ' ' + (d === 5 ? 'lăm' : D[d]));
    return D[c] + ' mươi' + (d === 0 ? '' : ' ' + (d === 1 ? 'mốt' : d === 4 ? 'tư' : d === 5 ? 'lăm' : D[d]));
  }
  function three(n, full) {
    const t = Math.floor(n / 100), r = n % 100;
    if (!t && !full) return two(r, false);
    return (D[t] + ' trăm ' + two(r, true)).trim();
  }
  T.read = n => {
    if (n === 0) return 'không';
    const k = Math.floor(n / 1000), r = n % 1000;
    return ((k ? three(k, false) + ' nghìn ' : '') + (r ? three(r, k > 0) : '')).trim();
  };
  T.roman = n => { let o = ''; for (const [v, c] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { o += c; n -= v; } return o; };

  /* Lưu tiến độ trên máy; nếu trình duyệt chặn thì vẫn chơi được trong phiên này. */
  const KEY = 'tau-toan-v1';
  const blank = () => ({ v: 1, lessons: {}, best: 0, sound: true });
  let data = blank();
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.v === 1 && d.lessons) data = Object.assign(blank(), d); } catch (e) { /* dữ liệu hỏng: bắt đầu lại */ }
  T.save = {
    get data() { return data; },
    write() { try { localStorage.setItem(KEY, JSON.stringify(data)); T.save.failed = false; } catch (e) { T.save.failed = true; } },
    lesson(id) { return data.lessons[id] || { stars: 0, plays: 0, first: 0, total: 0 }; },
    finish(id, stars, first, total) {
      const l = T.save.lesson(id);
      data.lessons[id] = { stars: Math.max(l.stars, stars), plays: l.plays + 1, first: l.first + first, total: l.total + total };
      T.save.write();
    },
    /* Kỷ lục Tốc hành từng môn; môn Toán giữ chỗ lưu cũ (best). */
    best(c) { return c.id === 'l3k2' ? data.best : (data.bests || {})[c.id] || 0; },
    setBest(c, n) { if (c.id === 'l3k2') data.best = n; else (data.bests = data.bests || {})[c.id] = n; },
    reset() { const snd = data.sound; data = blank(); data.sound = snd; T.save.write(); }
  };

  let ac;
  function tone(f, at, len, type, vol, to) {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len + 0.05);
  }
  T.sfx = name => {
    if (!data.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      if (name === 'tap') tone(520, 0, 0.06, 'triangle', 0.08);
      if (name === 'ok') { tone(587, 0, 0.14, 'triangle', 0.16); tone(880, 0.1, 0.24, 'triangle', 0.16); }
      if (name === 'no') tone(260, 0, 0.22, 'sine', 0.15, 190);
      if (name === 'horn') { [349, 440, 523].forEach(f => { tone(f, 0, 0.28, 'sawtooth', 0.035); tone(f, 0.36, 0.55, 'sawtooth', 0.035); }); }
    } catch (e) { /* không có âm thanh cũng không sao */ }
  };
  /* Giọng đọc: chọn giọng Việt tự nhiên nhất máy có; giọng máy espeak chỉ dùng khi không còn giọng khác. */
  const rank = v => (/natural|neural|online/i.test(v.name) ? 4 : /premium|enhanced/i.test(v.name) ? 3 : /google|linh|microsoft/i.test(v.name) ? 2 : /espeak/i.test(v.name + v.voiceURI) ? 0 : 1);
  T.bestVoice = (list, lang) => list.filter(v => v.lang.toLowerCase().startsWith(lang || 'vi')).sort((a, b) => rank(b) - rank(a))[0];
  const voice = lang => window.speechSynthesis && T.bestVoice(speechSynthesis.getVoices(), lang);
  if (window.speechSynthesis) speechSynthesis.getVoices(); // một số trình duyệt nạp danh sách giọng chậm
  T.canSpeak = lang => !!voice(lang || 'vi');
  /* Đổi đề bài thành lời: số, ký hiệu, đơn vị viết hẳn ra chữ. Trả về từng câu để có quãng nghỉ. */
  T.spoken = html => {
    const d = document.createElement('div'); d.innerHTML = html;
    d.querySelectorAll('.slot').forEach(e => (e.textContent = ' ô trống '));
    d.querySelectorAll('.roman').forEach(e => (e.textContent = ' ' + [...e.textContent].map(c => ({ I: 'i', V: 'vê', X: 'ích' })[c]).join(', ') + ' '));
    d.querySelectorAll('.big').forEach(e => { e.prepend('. '); e.append('. '); });
    const t = d.textContent.replace(/(\d)\u00a0(?=\d)/g, '$1').replace(/dấu \?/g, 'ô trống').replace(/[“”"]/g, '')
      .replace(/cm²/g, 'xăng-ti-mét vuông').replace(/(\d) cm(?!\p{L})/gu, '$1 xăng-ti-mét').replace(/(\d) kg(?!\p{L})/gu, '$1 ki-lô-gam').replace(/(\d) l(?!\p{L})/gu, '$1 lít')
      .replace(/\((?=\d)/g, ' mở ngoặc ').replace(/(\d)\)/g, '$1 đóng ngoặc ').replace(/[()]/g, ', ')
      .replace(/ \+ /g, ' cộng ').replace(/ − /g, ' trừ ').replace(/ × /g, ' nhân ').replace(/ : /g, ' chia ').replace(/ = /g, ' bằng ')
      .replace(/(\d)(?=\p{L})/gu, '$1 ').replace(/\d+/g, n => T.read(+n)).replace(/tháng bốn(?!\p{L})/gu, 'tháng tư').replace(/([:?])\s*\./g, '$1');
    return t.replace(/\s+/g, ' ').replace(/ ([.,?])/g, '$1').split(/(?<=[.?:…])\s+/).map(x => x.replace(/^[.,\s]+/, '').trim()).filter(Boolean);
  };
  /* Tách lời theo ngôn ngữ: phần .en đọc bằng giọng Anh, còn lại đọc bằng giọng Việt. */
  T.speech = html => {
    const d = document.createElement('div'), en = []; d.innerHTML = html;
    d.querySelectorAll('.en').forEach(e => { if (!e.textContent.trim()) return; en.push(e.textContent.trim()); e.textContent = String.fromCharCode(0xe000 + en.length - 1); });
    return T.spoken(d.innerHTML).flatMap(x => x.split(/([\ue000-\uf8ff])/)).filter(x => /[\p{L}\ue000-\uf8ff]/u.test(x)).map(x => { const c = x.charCodeAt(0) - 0xe000; return c >= 0 && c < 6400 ? ['en', en[c]] : ['vi', x.trim()]; });
  };
  const utter = ([lang, x]) => { const v = voice(lang); if (!v) return; const u = new SpeechSynthesisUtterance(x); u.voice = v; u.lang = v.lang; u.rate = 0.85; speechSynthesis.speak(u); };
  T.speak = html => {
    if (!window.speechSynthesis) return;
    const on = speechSynthesis.speaking; speechSynthesis.cancel(); if (on) return; // bấm lần nữa để dừng
    T.speech(html).forEach(utter);
  };
  T.sayEn = x => { if (!T.canSpeak('en')) return; speechSynthesis.cancel(); utter(['en', x.replace(/<[^>]+>/g, '')]); };
  let emo; // máy có vẽ được hình emoji màu không
  T.emoji = () => {
    if (emo == null) try { const c = document.createElement('canvas'), x = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = 24; x.font = '18px sans-serif'; x.textBaseline = 'top'; x.fillText('🦜', 0, 0); const p = x.getImageData(0, 0, 24, 24).data; emo = false; for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 99 && Math.abs(p[i] - p[i + 1]) + Math.abs(p[i + 1] - p[i + 2]) > 60) { emo = true; break; } } catch (e) { emo = false; }
    return emo;
  };
  T.h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; if (tag === 'button') e.type = 'button'; return e; };
})();
