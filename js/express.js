/* Tốc hành: bẻ ghi cho tàu chạy vào đường có đáp án đúng. */
(function () {
  const T = window.T;
  T.express = course => {
    T.screen('express');
    const el = document.querySelector('#express');
    el.innerHTML = `<div class="bar"><button type="button" class="exit">Rời tàu</button><b class="score"></b><span class="life"></span></div><div class="xq"></div><div class="xw"><canvas></canvas></div><div class="xc"><button type="button" data-d="-1">← Trái</button><button type="button" class="boost">Tăng tốc ×2</button><button type="button" data-d="1">Phải →</button></div>`;
    const c = el.querySelector('canvas'), x = c.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, k, score = 0, life = 3, lane = 1, px = 1, y = 0, q, hold = false, pause = 1.2, streak = 0, right = 0, scroll = 0, over = false, last = 0, res = null, started = false;
    const size = () => { const r = c.parentNode.getBoundingClientRect(); k = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; c.width = W * k; c.height = H * k; }; size();
    const hud = () => { el.querySelector('.score').textContent = `${score} điểm`; el.querySelector('.life').textContent = `Còn ${life} vé`; };
    const next = () => { q = T.pick(course.quick)(); y = 0; res = null; T.xq = q; el.querySelector('.xq').innerHTML = `<div>${q.q}</div>`; }; next(); hud();
    const road = () => Math.min(W, 620), lx = i => W / 2 + (i - 1) * road() / 3;
    const move = d => { if (!res) { lane = Math.max(0, Math.min(2, lane + d)); T.sfx('tap'); } };
    const key = e => { if (over || document.querySelector('#dlg').open) return; if (e.key === 'ArrowLeft') move(-1); else if (e.key === 'ArrowRight') move(1); else if ('123'.includes(e.key) && !res) lane = +e.key - 1; else if (e.key === 'ArrowUp' || e.key === ' ') hold = e.type === 'keydown'; else return; e.preventDefault(); };
    const up = e => { if (e.key === 'ArrowUp' || e.key === ' ') hold = false; };
    addEventListener('keydown', key); addEventListener('keyup', up); addEventListener('resize', size);
    const stop = () => { over = true; removeEventListener('keydown', key); removeEventListener('keyup', up); removeEventListener('resize', size); };
    el.querySelector('.exit').onclick = () => { stop(); T.screen('map'); };
    el.querySelectorAll('[data-d]').forEach(b => (b.onclick = () => move(+b.dataset.d)));
    const bo = el.querySelector('.boost'); bo.onpointerdown = () => { hold = true; }; bo.onpointerup = bo.onpointerleave = bo.onpointercancel = () => { hold = false; };
    c.onpointerdown = e => { const r = c.getBoundingClientRect(); if (!res) lane = Math.max(0, Math.min(2, Math.round((e.clientX - r.left - W / 2) / (road() / 3)) + 1)); };

    const rr = (a, b, w, h, r, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); };
    function car(cx, cy, f, head) { rr(cx - 19, cy, 38, 46, head ? [16, 16, 5, 5] : 5, f); rr(cx - 12, cy + (head ? 9 : 7), 24, head ? 11 : 32, 3, head ? '#e9f6fb' : 'rgba(255,255,255,.28)'); if (head) rr(cx - 19, cy + 28, 38, 5, 0, '#ffc83d'); }
    function draw() {
      x.setTransform(k, 0, 0, k, 0, 0); x.fillStyle = '#97c878'; x.fillRect(0, 0, W, H);
      const s = scroll % 220; for (let i = -1; i < H / 220 + 1; i++) for (const [dx, dy, r] of [[-road() / 2 - 40, 30, 20], [road() / 2 + 46, 120, 24], [-road() / 2 - 110, 150, 27], [road() / 2 + 130, 20, 21]]) { x.fillStyle = '#3b9a5f'; x.beginPath(); x.arc(W / 2 + dx, i * 220 + dy + s, r, 0, 7); x.fill(); }
      for (let i = 0; i < 3; i++) { const X = lx(i); rr(X - 34, -5, 68, H + 10, 0, '#cdbb98'); x.fillStyle = '#8a6a48'; for (let t = -26 + scroll % 26; t < H; t += 26) x.fillRect(X - 27, t, 54, 8); x.fillStyle = '#17324d'; x.fillRect(X - 19, 0, 5, H); x.fillRect(X + 14, 0, 5, H); }
      const ty = H - 165, gy = -60 + y * (ty + 30), w = Math.min(road() / 3 - 10, 180);
      for (let i = 0; i < 3; i++) { const f = res ? (i === q.ans ? '#24844a' : i === lane ? '#b52e22' : '#5d7387') : i === lane ? '#1d5fa8' : '#17324d', X = lx(i); rr(X - w / 2, gy, w, 52, 9, '#fff'); rr(X - w / 2 + 3, gy + 3, w - 6, 46, 7, f); x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; let fs = 24; do x.font = `700 ${fs--}px Quicksand,sans-serif`; while (x.measureText(q.opts[i]).width > w - 16 && fs > 12); x.fillText(q.opts[i], X, gy + 27); }
      const X = lx(0) + px * road() / 3, col = ['#2b6cb0', '#2f9e5b', '#e08a1e']; for (let i = Math.min(3, streak); i > 0; i--) car(X, ty + i * 49, col[i - 1]); car(X, ty, '#d8392b', true);
      if (hold && !calm) { x.fillStyle = 'rgba(255,255,255,.6)'; for (let i = 0; i < 6; i++) x.fillRect(lx(0) - 60 + i * road() / 6 + 20, (scroll * 2 + i * 97) % H, 3, 40); }
    }
    function frame(t) {
      if (over) return; const dt = Math.min(.05, (t - (last || t)) / 1000); last = t;
      if (!document.querySelector('#dlg').open) {
        px += (lane - px) * Math.min(1, dt * 12);
        if (pause > 0) { pause -= dt; if (pause <= 0 && res) { if (life <= 0) return finish(); next(); } if (!res || res === 'ok') scroll += 90 * dt; }
        else {
          const sp = (hold ? 3 : 1) / Math.max(5, 9 - right * .15); y += sp * dt; scroll += sp * dt * H;
          if (hold) started = started || y < .6;
          if (y >= 1) { const fast = started; started = false; if (lane === q.ans) { res = 'ok'; streak++; right++; score += (10 + Math.min(3, streak - 1) * 5) * (fast ? 2 : 1); pause = .7; T.sfx('ok'); } else { res = 'no'; streak = 0; life--; pause = 2.4; T.sfx('no'); } hold = false; hud(); }
        }
      }
      draw(); requestAnimationFrame(frame);
    }
    function finish() {
      stop(); const best = score > T.save.best(course); if (best) { T.save.setBest(course, score); T.save.write(); }
      const d = T.h('div', 'xend', `<h2>Tàu về bến</h2><p>Em bẻ ghi đúng <b>${right}</b> lần, được <b>${score} điểm</b>.${best ? ' Kỷ lục mới!' : ` Kỷ lục: ${T.save.best(course)} điểm.`}</p>`);
      const a = T.h('button', 'main', 'Chạy chuyến nữa'), b = T.h('button', 'alt', 'Về bản đồ'); a.onclick = () => T.express(course); b.onclick = () => T.screen('map'); d.append(a, b); el.append(d); a.focus();
    }
    requestAnimationFrame(frame);
  };
})();
