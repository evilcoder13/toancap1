/* TOÁN LỚP 3 – HỌC KỲ 2 (mục lục theo bộ Kết nối tri thức với cuộc sống, Bài 45–81).
   Mỗi bài có danh sách bộ sinh câu hỏi g(lv) (lv: 0 dễ → 1 khó). Thêm lớp khác: tạo tệp
   tương tự và gọi T.addCourse({...}). */
(function () {
  const T = window.T, { ri, pick, shuffle, fmt, read, roman } = T;
  const num = (p, ans, o) => Object.assign({ type: 'num', p, boxes: [{ label: o.label || '', unit: o.unit || '', ans }] }, o);
  const multi = (p, boxes, o) => Object.assign({ type: 'num', p, boxes }, o);
  const choice = (p, opts, ans, o) => Object.assign({ type: 'choice', p, opts, ans }, o);
  const digits = n => String(n).split('').map(Number);
  const PLACE = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn'];
  const NAMES = ['Nam', 'Mai', 'Việt', 'Rô-bốt', 'An', 'Bình', 'Lan', 'Hoa', 'Minh'];
  const big = c => `<div class="big">${c}</div>`;
  const uniq = (n, f) => { const s = new Set(); let g = 0; while (s.size < n && g++ < 999) s.add(f()); return [...s]; };

  /* ---------- Số và cấu tạo số ---------- */
  const lim = d => [10 ** (d - 1), 10 ** d - 1];
  const build = d => () => { const n = ri(...lim(d)); return { type: 'blocks', p: `Xếp số: <b>${read(n)}</b>`, n, d, hint: 'Đọc lần lượt từng hàng: hàng nào không có thì để 0.', ex: `${read(n)} viết là <b>${fmt(n)}</b>.` }; };
  const readBlocks = d => () => {
    const n = ri(...lim(d)), g = digits(n);
    return num('Các thẻ số dưới đây ghép thành số nào?', n, { v: T.cards(n), hint: `Đếm số thẻ ở mỗi hàng: ${g.map((x, i) => `${x} ${PLACE[d - 1 - i]}`).join(', ')}.`, ex: `Số đó là <b>${fmt(n)}</b> (${read(n)}).` });
  };
  const write = d => () => { const n = pick([ri(...lim(d)), ri(1, 9) * 10 ** (d - 1) + ri(1, 99)]); return num(`Viết số: <b>${read(n)}</b>`, n, { hint: 'Hàng nào không được nhắc tới thì viết chữ số 0. “Linh” nghĩa là hàng chục bằng 0.', ex: `${read(n)}: <b>${fmt(n)}</b>` }); };
  const place = d => () => {
    const g = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, d), n = +g.join(''), i = ri(0, d - 1);
    return choice(`Trong số <b>${fmt(n)}</b>, chữ số <b>${g[i]}</b> thuộc hàng nào?`, PLACE.slice(0, d).reverse().map(x => 'Hàng ' + x), d - 1 - (d - 1 - i), { hint: 'Đếm từ phải sang trái: đơn vị, chục, trăm, nghìn, chục nghìn.', ex: `Chữ số ${g[i]} thuộc hàng <b>${PLACE[d - 1 - i]}</b>.` });
  };
  const expand = d => () => {
    let n; do n = ri(...lim(d)); while (digits(n).filter(x => x).length < 2);
    const g = digits(n), parts = g.map((x, i) => x * 10 ** (d - 1 - i)).filter(x => x);
    return num('Tìm tổng:' + big(parts.map(fmt).join(' + ')), n, { hint: 'Mỗi số hạng cho biết một hàng của số cần tìm.', ex: `${parts.map(fmt).join(' + ')} = <b>${fmt(n)}</b>` });
  };
  const seq = (steps, max) => () => {
    const s = pick(steps), a = ri(Math.ceil(max / 10 / s), Math.floor((max - 4 * s) / s)) * s + (s === 1 ? 0 : 0), h = ri(1, 3), k = [0, 1, 2, 3, 4].map(i => a + i * s);
    return num('Số nào còn thiếu trên toa tàu?', k[h], { v: `<div class="wagons">${k.map((x, i) => `<span class="${i === h ? 'miss' : ''}">${i === h ? '?' : fmt(x)}</span>`).join('')}</div>`, hint: `Các số đứng liền nhau hơn kém nhau ${fmt(s)}.`, ex: `${fmt(k[h - 1])} + ${fmt(s)} = <b>${fmt(k[h])}</b>` });
  };
  const near = max => () => { const n = ri(max / 10, max - 2), up = T.rnd() < .5; return num(`Số liền ${up ? 'sau' : 'trước'} của <b>${fmt(n)}</b> là số nào?`, up ? n + 1 : n - 1, { hint: `Số liền ${up ? 'sau thì cộng thêm' : 'trước thì bớt đi'} 1.`, ex: `${fmt(n)} ${up ? '+' : '−'} 1 = <b>${fmt(up ? n + 1 : n - 1)}</b>` }); };

  /* ---------- So sánh ---------- */
  function closePair(d) { const a = ri(...lim(d)), k = ri(0, d - 1); let g = digits(a); g[k] = k ? ri(0, 9) : ri(1, 9); return [a, T.rnd() < .5 ? +g.join('') : +shuffle(g.slice(1)).reduce((s, x) => s + x, '' + g[0])]; }
  const cmp = d => lv => {
    let [a, b] = closePair(d), A = fmt(a), exA = '';
    if (lv > .5 && a > 2 * 10 ** (d - 1)) { const t = 10 ** (d - 1), m = a - t; A = `${fmt(m)} + ${fmt(t)}`; exA = `${A} = ${fmt(a)}. `; }
    const s = a > b ? 0 : a < b ? 1 : 2;
    return choice('Chọn dấu thích hợp thay cho dấu ?' + big(`${A} <i class="slot">?</i> ${fmt(b)}`), ['&gt;', '&lt;', '='], s, { row: true, hint: 'So sánh từng cặp chữ số cùng hàng, bắt đầu từ hàng cao nhất.' + (exA ? ' Nhớ tính tổng trước.' : ''), ex: `${exA}${fmt(a)} <b>${['&gt;', '&lt;', '='][s]}</b> ${fmt(b)}` });
  };
  const nearSet = (k, d) => { const h = ri(1, 9); return uniq(k, () => T.rnd() < .7 ? h * 10 ** (d - 1) + ri(0, 10 ** (d - 1) - 1) : ri(...lim(d))); };
  const order = d => () => { const up = T.rnd() < .5, a = nearSet(4, d), s = a.slice().sort((x, y) => up ? x - y : y - x); return { type: 'order', p: `Chạm các toa theo thứ tự <b>${up ? 'từ bé đến lớn' : 'từ lớn đến bé'}</b>`, items: a, sorted: s, hint: 'So sánh hàng cao nhất trước; nếu bằng nhau thì xét hàng tiếp theo.', ex: s.map(fmt).join(up ? ' &lt; ' : ' &gt; ') }; };
  const extreme = d => () => { const up = T.rnd() < .5, a = nearSet(4, d), m = up ? Math.max(...a) : Math.min(...a); return choice(`Số nào <b>${up ? 'lớn' : 'bé'} nhất</b>?`, a.map(fmt), a.indexOf(m), { hint: 'So sánh hàng cao nhất trước, rồi đến các hàng tiếp theo.', ex: `Số ${up ? 'lớn' : 'bé'} nhất là <b>${fmt(m)}</b>.` }); };

  /* ---------- Chữ số La Mã ---------- */
  const romanEx = n => { const t = Math.floor(n / 10) * 10, r = n % 10; return t && r ? `${roman(t)} là ${t}, ${roman(r)} là ${r}: ${t} + ${r} = ${n}` : `${roman(n)} là ${n}`; };
  const romanRead = lv => { const n = lv < .4 ? ri(1, 12) : ri(4, 20); return num('Số La Mã này là số mấy?' + big(`<span class="roman">${roman(n)}</span>`), n, { hint: 'I = 1, V = 5, X = 10. Chữ I đứng <b>trước</b> V, X thì bớt 1; đứng <b>sau</b> thì thêm.', ex: romanEx(n) + '.' }); };
  const romanWrite = lv => { const n = lv < .4 ? ri(2, 12) : ri(4, 20); return { type: 'roman', p: `Viết số <b>${n}</b> bằng chữ số La Mã`, n, hint: '4 là IV, 9 là IX. Không viết quá ba chữ I liền nhau.', ex: romanEx(n) + '.' }; };
  const romanCmp = () => { const a = ri(1, 20), b = ri(1, 20), s = a > b ? 0 : a < b ? 1 : 2; return choice('Chọn dấu thích hợp' + big(`<span class="roman">${roman(a)}</span> <i class="slot">?</i> <span class="roman">${roman(b)}</span>`), ['&gt;', '&lt;', '='], s, { row: true, hint: 'Đổi từng số La Mã ra số thường rồi so sánh.', ex: `${roman(a)} = ${a}, ${roman(b)} = ${b} nên ${roman(a)} <b>${['&gt;', '&lt;', '='][s]}</b> ${roman(b)}.` }); };

  /* ---------- Làm tròn ---------- */
  const UN = { 10: 'chục', 100: 'trăm', 1000: 'nghìn', 10000: 'chục nghìn' };
  const roundTo = (n, u) => Math.floor(n / u + .5) * u;
  const roundEx = (n, u) => { const d = Math.floor(n / (u / 10)) % 10; return `Chữ số hàng ${UN[u / 10] || 'đơn vị'} là ${d} ${d < 5 ? '&lt; 5 nên làm tròn xuống' : '≥ 5 nên làm tròn lên'}: <b>${fmt(roundTo(n, u))}</b>.`; };
  const roundN = (u, max) => { let n; do n = ri(max / 10, max - u); while (n % u === 0); return n; };
  const rline = (us, max) => () => { const u = pick(us), n = roundN(u, max), a = Math.floor(n / u) * u; return { type: 'line', p: `<b>${fmt(n)}</b> gần ga nào hơn? Làm tròn số này đến <b>hàng ${UN[u]}</b>`, n, a, b: a + u, ans: roundTo(n, u), hint: 'Nhìn vạch chính giữa: từ vạch giữa trở lên thì làm tròn lên.', ex: roundEx(n, u) }; };
  const rnum = (us, max) => () => { const u = pick(us), n = roundN(u, max); return num(`Làm tròn số <b>${fmt(n)}</b> đến <b>hàng ${UN[u]}</b>`, roundTo(n, u), { hint: `Xét chữ số hàng ${UN[u / 10] || 'đơn vị'}: bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên.`, ex: roundEx(n, u) }); };

  /* ---------- Hình học ---------- */
  const poly = (pts, labs) => `<svg class="shape" viewBox="0 0 300 180"><polygon points="${pts.map(a => a.join()).join(' ')}"/>${labs.map(([x, y, t]) => `<text x="${x}" y="${y}">${t}</text>`).join('')}</svg>`;
  const triV = (a, b, c) => poly([[60, 150], [250, 150], [120, 34]], [[155, 172, a + ' cm'], [212, 84, b + ' cm'], [58, 90, c + ' cm']]);
  const quadV = (a, b, c, d) => poly([[70, 146], [240, 146], [214, 40], [96, 30]], [[155, 170, a + ' cm'], [260, 92, b + ' cm'], [156, 24, c + ' cm'], [48, 92, d + ' cm']]);
  const rectV = (a, b) => poly([[60, 40], [240, 40], [240, 140], [60, 140]], [[150, 164, a + ' cm'], [272, 95, b + ' cm']]);
  const sqV = a => poly([[95, 30], [205, 30], [205, 140], [95, 140]], [[150, 164, a + ' cm']]);
  const periTri = () => { const a = ri(6, 14), b = ri(6, 14), c = ri(Math.abs(a - b) + 2, a + b - 2); return num('Tính chu vi hình tam giác', a + b + c, { unit: 'cm', v: triV(a, b, c), hint: 'Chu vi là tổng độ dài các cạnh.', ex: `${a} + ${b} + ${c} = <b>${a + b + c} cm</b>` }); };
  const periQuad = () => { const s = [ri(8, 14), ri(8, 14), ri(8, 14), ri(8, 14)], t = s.reduce((x, y) => x + y); return num('Tính chu vi hình tứ giác', t, { unit: 'cm', v: quadV(...s), hint: 'Cộng độ dài cả bốn cạnh.', ex: `${s.join(' + ')} = <b>${t} cm</b>` }); };
  const periRect = lv => { const b = ri(3, lv > .5 ? 20 : 9), a = b + ri(2, 15); return num('Tính chu vi hình chữ nhật', (a + b) * 2, { unit: 'cm', v: rectV(a, b), hint: 'Chu vi = (chiều dài + chiều rộng) × 2.', ex: `(${a} + ${b}) × 2 = <b>${(a + b) * 2} cm</b>` }); };
  const periSq = () => { const a = ri(4, 25); return num('Tính chu vi hình vuông', a * 4, { unit: 'cm', v: sqV(a), hint: 'Hình vuông có 4 cạnh bằng nhau: lấy một cạnh nhân 4.', ex: `${a} × 4 = <b>${a * 4} cm</b>` }); };
  const periBack = () => { const a = ri(3, 15); return num(`Hình vuông có chu vi <b>${a * 4} cm</b>. Độ dài một cạnh là bao nhiêu?`, a, { unit: 'cm', hint: 'Chu vi gấp 4 lần cạnh, vậy cạnh = chu vi : 4.', ex: `${a * 4} : 4 = <b>${a} cm</b>` }); };
  const cells = (list, w, h, cls) => `<svg class="cells ${cls || ''}" viewBox="-1 -1 ${w * 24 + 2} ${h * 24 + 2}" style="aspect-ratio:${w}/${h};width:min(100%,${w * 34}px)">${list.map(([x, y]) => `<rect class="on" x="${x * 24}" y="${y * 24}" width="24" height="24"/>`).join('')}${[...Array(w + 1)].map((_, i) => `<path d="M${i * 24} 0V${h * 24}"/>`).join('')}${[...Array(h + 1)].map((_, i) => `<path d="M0 ${i * 24}H${w * 24}"/>`).join('')}</svg>`;
  function blob(n, w, h) { const s = [[ri(1, w - 2), ri(1, h - 2)]], has = (x, y) => s.some(c => c[0] === x && c[1] === y); while (s.length < n) { const [x, y] = pick(s), [a, b] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]), X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < w && Y < h && !has(X, Y)) s.push([X, Y]); } return s; }
  const areaCount = lv => { const n = lv < .5 ? ri(5, 10) : ri(9, 16); return num('Mỗi ô vuông có diện tích 1 cm². Diện tích phần tô màu là bao nhiêu?', n, { unit: 'cm²', v: cells(blob(n, 8, 5), 8, 5), hint: 'Đếm số ô vuông được tô màu, đếm theo từng hàng để không sót.', ex: `Có ${n} ô vuông 1 cm² nên diện tích là <b>${n} cm²</b>.` }); };
  const areaCmp = () => { const a = ri(6, 11), b = T.rnd() < .25 ? a : a + pick([-2, -1, 1, 2]), s = a > b ? 0 : a < b ? 1 : 2; return choice('Hình nào có diện tích lớn hơn?', ['Hình A', 'Hình B', 'Bằng nhau'], s, { row: true, v: `<div class="pair"><figure>${cells(blob(a, 5, 5), 5, 5)}<figcaption>A</figcaption></figure><figure>${cells(blob(b, 5, 5), 5, 5, 'alt')}<figcaption>B</figcaption></figure></div>`, hint: 'Đếm số ô vuông của mỗi hình rồi so sánh.', ex: `Hình A có ${a} ô, hình B có ${b} ô: <b>${['hình A lớn hơn', 'hình B lớn hơn', 'hai hình bằng nhau'][s]}</b>.` }); };
  const areaUnit = () => { const k = ri(0, 3); let a, b, t, o; if (k === 0) { a = ri(12, 90); b = ri(12, 90); o = '+'; t = a + b; } else if (k === 1) { a = ri(50, 99); b = ri(10, 45); o = '−'; t = a - b; } else if (k === 2) { a = ri(11, 40); b = ri(2, 5); o = '×'; t = a * b; } else { b = ri(2, 6); t = ri(6, 15); a = b * t; o = ':'; } const e = `${a} cm² ${o} ${b}${k < 2 ? ' cm²' : ''}`; return num('Tính' + big(e), t, { unit: 'cm²', hint: 'Tính như với số bình thường, kết quả kèm đơn vị cm².', ex: `${e} = <b>${t} cm²</b>` }); };
  const drawArea = () => { const a = ri(2, 6), b = ri(2, 5), n = a * b; return { type: 'grid', p: `Vẽ một hình chữ nhật hoặc hình vuông có diện tích <b>${n} cm²</b>`, area: n, hint: 'Tìm hai số nhân với nhau được ' + n + ': số ô một hàng × số hàng.', ex: `Ví dụ: ${a} × ${b} = <b>${n} cm²</b>.` }; };
  const drawPeri = () => { const a = ri(2, 6), b = ri(2, 5), n = (a + b) * 2; return { type: 'grid', p: `Vẽ một hình chữ nhật hoặc hình vuông có chu vi <b>${n} cm</b>. Mỗi ô có cạnh 1 cm.`, peri: n, hint: `Chiều dài + chiều rộng = ${n} : 2 = ${n / 2}.`, ex: `Ví dụ: (${a} + ${b}) × 2 = <b>${n} cm</b>.` }; };
  const areaRect = () => { const b = ri(3, 9), a = b + ri(1, 12); return num('Tính diện tích hình chữ nhật', a * b, { unit: 'cm²', v: rectV(a, b), hint: 'Diện tích = chiều dài × chiều rộng (cùng đơn vị đo).', ex: `${a} × ${b} = <b>${a * b} cm²</b>` }); };
  const areaSq = () => { const a = ri(3, 9); return num('Tính diện tích hình vuông', a * a, { unit: 'cm²', v: sqV(a), hint: 'Diện tích hình vuông = cạnh × cạnh.', ex: `${a} × ${a} = <b>${a * a} cm²</b>` }); };
  const areaWord = () => { const b = ri(3, 8), k = ri(2, 3), a = b * k; return num(`Một tấm bìa hình chữ nhật có chiều rộng ${b} cm, chiều dài gấp ${k} lần chiều rộng. Tính diện tích tấm bìa.`, a * b, { unit: 'cm²', hint: `Tìm chiều dài trước: ${b} × ${k}. Sau đó lấy chiều dài × chiều rộng.`, ex: `Chiều dài: ${b} × ${k} = ${a} (cm). Diện tích: ${a} × ${b} = <b>${a * b} cm²</b>` }); };

  /* ---------- Bốn phép tính ---------- */
  const colQ = (op, a, b) => ({ type: 'column', op, a, b, p: `Đặt tính rồi tính: <b>${fmt(a)} ${op} ${fmt(b)}</b>`, r: op === '+' ? a + b : op === '−' ? a - b : a * b });
  const colAdd = max => lv => { const lo = max / 10; const a = ri(lo, max * .75), b = lv < .4 ? ri(lo / 10, max - a - 1) : ri(Math.min(lo, max - a - 1), max - a - 1); return colQ('+', a, b); };
  const colSub = max => () => { const a = ri(max * .2, max - 1), b = ri(max / 100, a - max / 10); return colQ('−', a, b); };
  const colMul = max => lv => { const m = lv < .4 ? ri(2, 4) : ri(2, 7); return colQ('×', ri(max / 10, Math.floor((max - 1) / m)), m); };
  const longdiv = max => lv => { const d = lv < .4 ? ri(2, 5) : ri(3, 9); let a = ri(max / 10, max - 1); if (lv < .4) a -= a % d; if (a < max / 10) a += d; return { type: 'longdiv', a, d, p: `Đặt tính rồi tính: <b>${fmt(a)} : ${d}</b>` }; };
  const mental = (ops, max) => () => {
    const op = pick(ops), u = max / 10; let a, b, r, h;
    if (op === '+') { const t = ri(3, 10); a = ri(1, t - 1); b = t - a; r = t * u; a *= u; b *= u; h = '+'; }
    if (op === '−') { const t = ri(3, 10); b = ri(1, t - 1); a = t * u; b *= u; r = a - b; h = '−'; }
    if (op === '×') { b = ri(2, 5); a = ri(1, Math.floor(10 / b)); r = a * b * u; a *= u; h = '×'; }
    if (op === ':') { b = ri(2, 5); r = ri(1, Math.floor(10 / b)); a = r * b * u; r *= u; h = ':'; }
    const w = u === 1000 ? 'nghìn' : 'chục nghìn', f = x => `${x / u} ${w}`, bb = op === '+' || op === '−' ? f(b) : b;
    return num('Tính nhẩm' + big(`${fmt(a)} ${op} ${fmt(b)}`), r, { hint: `Nhẩm theo ${w}: ${f(a)} ${h} ${bb}.`, ex: `${f(a)} ${h} ${bb} = ${f(r)}, vậy ${fmt(a)} ${op} ${fmt(b)} = <b>${fmt(r)}</b>` });
  };
  const find = max => () => { const u = max / 100, x = ri(5, 60) * u, y = ri(3, 35) * u; if (T.rnd() < .5) return num('Tìm số thích hợp thay cho dấu ?' + big(`<i class="slot">?</i> + ${fmt(y)} = ${fmt(x + y)}`), x, { hint: 'Muốn tìm một số hạng, lấy tổng trừ đi số hạng kia.', ex: `${fmt(x + y)} − ${fmt(y)} = <b>${fmt(x)}</b>` }); return num('Tìm số thích hợp thay cho dấu ?' + big(`<i class="slot">?</i> − ${fmt(y)} = ${fmt(x)}`), x + y, { hint: 'Muốn tìm số bị trừ, lấy hiệu cộng với số trừ.', ex: `${fmt(x)} + ${fmt(y)} = <b>${fmt(x + y)}</b>` }); };
  const expr = max => () => {
    const u = max / 100, k = ri(0, 3); let a = ri(4, 12), b = ri(2, 6), c = ri(3, 20), e, r, h, s;
    if (k === 0) { r = (c + a * b) * u; e = `${fmt(c * u)} + ${fmt(a * u)} × ${b}`; h = 'Có cộng và nhân: làm phép nhân trước.'; s = `${fmt(c * u)} + ${fmt(a * b * u)}`; }
    if (k === 1) { r = (a + c) * u * b; if (r >= max) { c = 2; a = 4; r = 6 * u * b; } e = `(${fmt(a * u)} + ${fmt(c * u)}) × ${b}`; h = 'Làm phép tính trong ngoặc trước.'; s = `${fmt((a + c) * u)} × ${b}`; }
    if (k === 2) { const t = a * b + c; r = c * u; e = `${fmt(t * u)} − ${fmt(a * u)} × ${b}`; h = 'Có trừ và nhân: làm phép nhân trước.'; s = `${fmt(t * u)} − ${fmt(a * b * u)}`; }
    if (k === 3) { r = (a + c) * u; e = `${fmt(a * b * u)} : ${b} + ${fmt(c * u)}`; h = 'Có chia và cộng: làm phép chia trước.'; s = `${fmt(a * u)} + ${fmt(c * u)}`; }
    return num('Tính giá trị của biểu thức' + big(e), r, { hint: h, ex: `${e} = ${s} = <b>${fmt(r)}</b>` });
  };

  /* ---------- Toán có lời văn ---------- */
  const addW = max => () => { const u = max / 1000, a = ri(120, 380) * u, b = ri(20, 200) * u, more = T.rnd() < .5, c = more ? a + b : a - Math.min(b, a / 2); const d = Math.abs(c - a); const [who, w2, it, un] = pick([['Buổi sáng, cửa hàng bán được', 'Buổi chiều bán được', 'lít xăng', 'l'], ['Tháng trước, trang trại thu được', 'Tháng này thu được', 'quả trứng', 'quả'], ['Ngày thứ nhất, đoàn tàu chở', 'Ngày thứ hai chở', 'hành khách', 'người']]); return num(`${who} ${fmt(a)} ${it}. ${w2} ${more ? 'nhiều hơn' : 'ít hơn'} ${fmt(d)} ${it}. Hỏi cả hai lần được bao nhiêu ${it}?`, a + c, { unit: un, hint: `Bước 1: tìm lần thứ hai (${fmt(a)} ${more ? '+' : '−'} ${fmt(d)}). Bước 2: cộng hai lần lại.`, ex: `Lần hai: ${fmt(a)} ${more ? '+' : '−'} ${fmt(d)} = ${fmt(c)}. Cả hai: ${fmt(a)} + ${fmt(c)} = <b>${fmt(a + c)} ${un}</b>` }); };
  const subW = max => () => { const u = max / 1000, b = ri(100, 300) * u, c = ri(100, 300) * u, r = ri(50, 350) * u, a = b + c + r; const [s, m1, m2, q, un] = pick([['Một kho có # kg thóc', 'Lần đầu chuyển đi # kg', 'lần sau chuyển đi # kg', 'Hỏi trong kho còn lại bao nhiêu ki-lô-gam thóc?', 'kg'], ['Một bể chứa # l nước', 'Buổi sáng dùng # l', 'buổi chiều dùng # l', 'Hỏi trong bể còn bao nhiêu lít nước?', 'l'], ['Nhà máy làm được # chiếc bút', 'Đợt một bán # chiếc', 'đợt hai bán # chiếc', 'Hỏi nhà máy còn lại bao nhiêu chiếc bút?', 'chiếc']]); const f = (t, n) => t.replace('#', fmt(n)); return num(`${f(s, a)}. ${f(m1, b)}, ${f(m2, c)}. ${q}`, r, { unit: un, hint: 'Tìm tổng số đã lấy đi trước, rồi lấy số ban đầu trừ đi.', ex: `${fmt(b)} + ${fmt(c)} = ${fmt(b + c)}. ${fmt(a)} − ${fmt(b + c)} = <b>${fmt(r)} ${un}</b>` }); };
  const mulW = max => () => { const u = max / 1000, m = ri(3, 6), a = ri(11, Math.floor(90 / m)) * 10 * u, c = ri(5, 10) * 10 * u, two = T.rnd() < .6, t = a * m; const [s, un, w] = pick([['Mỗi toa tàu chở # kg hàng', 'kg', 'dỡ xuống'], ['Mỗi thùng chứa # l nước mắm', 'l', 'bán đi'], ['Mỗi đợt, xưởng làm được # viên gạch', 'viên', 'dùng hết']]); const noun = { kg: 'toa', l: 'thùng', viên: 'đợt' }[un]; return num(`${s.replace('#', fmt(a))}. Có ${m} ${noun} như thế${two ? `, người ta đã ${w} ${fmt(c)} ${un}. Hỏi còn lại` : '. Hỏi có tất cả'} bao nhiêu ${un === 'l' ? 'lít' : un === 'kg' ? 'ki-lô-gam' : un}?`, two ? t - c : t, { unit: un, hint: `Tìm số ${un === 'l' ? 'lít' : un} của ${m} ${noun} trước: ${fmt(a)} × ${m}.`, ex: `${fmt(a)} × ${m} = ${fmt(t)}` + (two ? `. ${fmt(t)} − ${fmt(c)} = <b>${fmt(t - c)} ${un}</b>` : ` (${un})`) }); };
  const divW = max => () => { const u = max / 1000, m = ri(3, 6), k = ri(2, m - 1), a = ri(4, Math.floor(90 / m)) * 10 * u, t = a * m; const [s, un, unl] = pick([['kg gạo được chia đều vào # bao', 'kg', 'bao'], ['quyển vở được chia đều cho # trường', 'quyển', 'trường'], ['l dầu được rót đều vào # bể', 'l', 'bể']]); return num(`${fmt(t)} ${s.replace('#', m)}. Hỏi <b>${k} ${unl}</b> như thế có bao nhiêu ${un === 'l' ? 'lít dầu' : un === 'kg' ? 'ki-lô-gam gạo' : 'quyển vở'}?`, a * k, { unit: un, hint: `Tìm số ở 1 ${unl} trước: ${fmt(t)} : ${m}. Rồi nhân với ${k}.`, ex: `${fmt(t)} : ${m} = ${fmt(a)}. ${fmt(a)} × ${k} = <b>${fmt(a * k)} ${un}</b>` }); };

  /* ---------- Thời gian ---------- */
  const clockRead = lv => { const h = ri(1, 12), m = lv < .4 ? ri(0, 11) * 5 : ri(1, 59); return multi('Đồng hồ chỉ mấy giờ?', [{ ans: h, unit: 'giờ' }, { ans: m, unit: 'phút' }], { v: T.clock(h * 60 + m), hint: 'Kim ngắn chỉ giờ (lấy số nó vừa đi qua). Kim dài chỉ phút: mỗi số cách nhau 5 phút.', ex: `Đồng hồ chỉ <b>${h} giờ ${m} phút</b>.` }); };
  const clockLess = () => { const h = ri(1, 11), k = ri(1, 5) * 5; return num('Đọc giờ theo cách “giờ kém”', k, { label: `${h + 1} giờ kém`, unit: 'phút', v: T.clock(h * 60 + 60 - k), hint: `Đếm xem kim dài còn bao nhiêu phút nữa thì tới số 12.`, ex: `${h} giờ ${60 - k} phút hay <b>${h + 1} giờ kém ${k} phút</b>.` }); };
  const clockSet = lv => { const h = ri(1, 11), less = lv > .4 && T.rnd() < .5, k = ri(1, 5) * 5, m = less ? 60 - k : lv > .6 ? ri(1, 59) : ri(1, 11) * 5; return { type: 'clock', p: 'Xoay kim để đồng hồ chỉ <b>' + (less ? `${h + 1} giờ kém ${k} phút` : `${h} giờ ${m} phút`) + '</b>', t: h * 60 + m, hint: less ? `Kém ${k} phút nữa mới đến ${h + 1} giờ: kim ngắn chưa tới số ${h + 1}.` : 'Kéo kim dài để chọn phút. Mỗi khoảng giữa hai số là 5 phút.', ex: `Đồng hồ cần chỉ <b>${h} giờ ${m} phút</b>.` }; };
  const pad2 = n => String(n).padStart(2, '0');
  const digital = () => { const h = ri(13, 21), m = ri(1, 11) * 5, b = h < 18 ? 'chiều' : 'tối'; return multi(`Đồng hồ điện tử chỉ giờ buổi ${b}. Đó là mấy giờ?`, [{ ans: h - 12, unit: 'giờ' }, { ans: m, unit: `phút ${b}` }], { v: `<div class="lcd">${h}:${pad2(m)}</div>`, hint: `Buổi chiều, buổi tối: lấy số giờ trừ 12.`, ex: `${h} − 12 = ${h - 12}: <b>${h - 12} giờ ${m} phút ${b}</b>.` }); };
  const duration = () => { const h = ri(7, 10), a = ri(0, 6) * 5, d = ri(2, Math.floor((60 - a) / 5) - 1) * 5, who = pick(NAMES), act = pick(['đọc sách', 'tập vẽ', 'đá bóng', 'làm bài tập']); return num(`${who} bắt đầu ${act} lúc ${h} giờ${a ? ` ${a} phút` : ''} và kết thúc lúc ${h} giờ ${a + d} phút. Hỏi ${who} đã ${act} trong bao nhiêu phút?`, d, { unit: 'phút', v: `<div class="pair">${T.clock(h * 60 + a)}${T.clock(h * 60 + a + d)}</div>`, hint: 'Cùng số giờ, nên lấy số phút lúc kết thúc trừ số phút lúc bắt đầu.', ex: `${a + d} − ${a} = <b>${d} phút</b>` }); };
  const DAYS = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật'], dim = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const wd = (m, d) => (new Date(2027, m - 1, d).getDay() + 6) % 7;
  const cal = m => { const s = wd(m, 1); return `<table class="cal"><caption>Tháng ${m} năm 2027</caption><tr>${['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(x => `<th>${x}</th>`).join('')}</tr>${[...Array(Math.ceil((s + dim[m - 1]) / 7))].map((_, w) => `<tr>${[0, 1, 2, 3, 4, 5, 6].map(i => { const d = w * 7 + i - s + 1; return `<td>${d > 0 && d <= dim[m - 1] ? d : ''}</td>`; }).join('')}</tr>`).join('')}</table>`; };
  const monthDays = () => { const m = ri(1, 12), n = dim[m - 1]; return choice(`Tháng ${m}${m === 2 ? ' năm 2027' : ''} có bao nhiêu ngày?`, ['28 ngày', '30 ngày', '31 ngày'], [28, 30, 31].indexOf(n), { row: true, hint: 'Dùng nắm tay: khớp nhô lên là tháng 31 ngày, chỗ lõm là tháng 30 ngày (riêng tháng 2 có 28 hoặc 29 ngày). Tháng 7 và tháng 8 đều nhô lên.', ex: `Tháng ${m} có <b>${n} ngày</b>.` }); };
  const calDay = () => { const m = ri(1, 12), d = ri(1, dim[m - 1]), w = wd(m, d), o = shuffle([w, ...shuffle([0, 1, 2, 3, 4, 5, 6].filter(x => x !== w)).slice(0, 3)]); return choice(`Ngày <b>${d} tháng ${m}</b> là thứ mấy?`, o.map(i => DAYS[i][0].toUpperCase() + DAYS[i].slice(1)), o.indexOf(w), { v: cal(m), hint: 'Tìm ngày trên tờ lịch rồi nhìn thẳng lên đầu cột.', ex: `Ngày ${d} tháng ${m} là <b>${DAYS[w]}</b>.` }); };
  const calFind = () => { const m = ri(1, 12), w = ri(0, 6), k = ri(1, 4), first = (w - wd(m, 1) + 7) % 7 + 1, d = first + (k - 1) * 7; return num(`<b>${DAYS[w][0].toUpperCase() + DAYS[w].slice(1)}</b> ${['đầu tiên', 'thứ hai', 'thứ ba', 'thứ tư'][k - 1]} của tháng ${m} là ngày bao nhiêu?`.replace(/(<\/b>) (thứ (hai|ba|tư)) của/, '$1 lần $2 của'), d, { label: 'Ngày', v: cal(m), hint: `Tìm cột ${DAYS[w]} rồi đếm từ trên xuống.`, ex: `Đó là <b>ngày ${d} tháng ${m}</b>.` }); };

  /* ---------- Tiền Việt Nam ---------- */
  const NOTES = [1000, 2000, 5000, 10000, 20000, 50000, 100000];
  const GOODS = [['quyển vở', 8, 15], ['hộp bút', 25, 48], ['quả bóng', 45, 90], ['ổ bánh mì', 12, 25], ['cốc nước mía', 10, 15], ['cuốn truyện', 22, 60], ['chiếc nón lá', 40, 85]];
  const pay = lv => { const [g, a, b] = pick(GOODS), n = ri(a, lv > .5 ? b : Math.min(b, a + 20)) * 1000; return { type: 'money', p: `Trả đúng <b>${fmt(n)} đồng</b> để mua một ${g}`, n, notes: NOTES.filter(x => x <= 50000), hint: 'Bắt đầu bằng tờ tiền lớn nhất không vượt quá số cần trả. Tổng tiền đã đặt nay hiện ở quầy.', ex: `Ví dụ: ${split(n).map(fmt).join(' + ')} = <b>${fmt(n)} đồng</b>` }; };
  const split = n => { const o = []; for (const x of NOTES.slice().reverse()) while (n >= x) { o.push(x); n -= x; } return o; };
  const moneySum = () => { const k = ri(3, 4), a = [...Array(k)].map(() => pick(NOTES.slice(0, 6))).sort((x, y) => y - x); const t = a.reduce((x, y) => x + y); if (t > 100000) return moneySum(); return num('Có tất cả bao nhiêu tiền?', t, { unit: 'đồng', v: `<div class="notes">${a.map(T.note).join('')}</div>`, hint: 'Cộng từ tờ có giá trị lớn nhất.', ex: `${a.map(fmt).join(' + ')} = <b>${fmt(t)} đồng</b>` }); };
  const changeQ = () => { const [g, a, b] = pick(GOODS), n = ri(a, b) * 1000, g2 = [20000, 50000, 100000].find(x => x > n), who = pick(NAMES); return num(`${who} mua một ${g} giá ${fmt(n)} đồng và đưa cô bán hàng tờ ${fmt(g2)} đồng. Cô trả lại bao nhiêu tiền?`, g2 - n, { unit: 'đồng', v: `<div class="notes">${T.note(g2)}</div>`, hint: 'Tiền trả lại = tiền đưa − giá tiền.', ex: `${fmt(g2)} − ${fmt(n)} = <b>${fmt(g2 - n)} đồng</b>` }); };
  const exchange = () => { const [x, y] = pick([[10000, 2000], [10000, 5000], [20000, 5000], [20000, 10000], [50000, 10000], [100000, 20000], [100000, 50000], [10000, 1000]]); return num(`Đổi một tờ ${fmt(x)} đồng thì được mấy tờ ${fmt(y)} đồng?`, x / y, { unit: 'tờ', v: `<div class="notes">${T.note(x)}<b>=</b>${T.note(y)}<b>× ?</b></div>`, hint: `Đếm thêm từng ${fmt(y)} cho tới ${fmt(x)}.`, ex: `${fmt(y)} × ${x / y} = ${fmt(x)}, vậy đổi được <b>${x / y} tờ</b>.` }); };

  /* ---------- Thống kê, xác suất ---------- */
  const tally = lv => { const ks = shuffle(Object.keys(T.items)).slice(0, lv < .5 ? 3 : 4), n = ks.map(() => ri(3, lv < .5 ? 7 : 9)), all = shuffle(ks.flatMap((k, i) => Array(n[i]).fill(k))); return multi('Đếm rồi ghi số liệu vào bảng. Chạm vào hình để đánh dấu đã đếm.', ks.map((k, i) => ({ icon: T.item(k), name: T.items[k][0], ans: n[i] })), { table: true, v: `<div class="scatter">${all.map(k => `<button type="button" class="it" aria-label="${T.items[k][0]}">${T.item(k)}</button>`).join('')}</div>`, hint: 'Đếm xong từng loại rồi mới sang loại khác.', ex: ks.map((k, i) => `${n[i]} ${T.items[k][0]}`).join(', ') + '.' }); };
  const tableQ = () => {
    const [title, heads, un] = pick([['Số cây mỗi lớp trồng được', ['Lớp 3A', 'Lớp 3B', 'Lớp 3C', 'Lớp 3D'], 'cây'], ['Số vé bán được trong ngày', ['Ga Huế', 'Ga Vinh', 'Ga Hà Nội', 'Ga Đà Nẵng'], 'vé'], ['Số sách thư viện cho mượn', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], 'quyển']]);
    const n = uniq(4, () => ri(12, 60)), v = `<table class="data"><caption>${title}</caption><tr>${heads.map(x => `<th>${x}</th>`).join('')}</tr><tr>${n.map(x => `<td>${x}</td>`).join('')}</tr></table>`, k = ri(0, 3);
    if (k === 0) { const up = T.rnd() < .5, m = n.indexOf(up ? Math.max(...n) : Math.min(...n)); return choice(`Cột nào có số ${un} <b>${up ? 'nhiều' : 'ít'} nhất</b>?`, heads, m, { v, hint: 'So sánh các số trong hàng dưới của bảng.', ex: `<b>${heads[m]}</b> với ${n[m]} ${un}.` }); }
    const [i, j] = shuffle([0, 1, 2, 3]); const [a, b] = n[i] > n[j] ? [i, j] : [j, i];
    if (k === 1) return num(`<b>${heads[a]}</b> nhiều hơn <b>${heads[b]}</b> bao nhiêu ${un}?`, n[a] - n[b], { unit: un, v, hint: 'Tìm hai số trong bảng rồi lấy số lớn trừ số bé.', ex: `${n[a]} − ${n[b]} = <b>${n[a] - n[b]} ${un}</b>` });
    if (k === 2) return num(`<b>${heads[a]}</b> và <b>${heads[b]}</b> có tất cả bao nhiêu ${un}?`, n[a] + n[b], { unit: un, v, hint: 'Tìm hai số trong bảng rồi cộng lại.', ex: `${n[a]} + ${n[b]} = <b>${n[a] + n[b]} ${un}</b>` });
    const t = n.reduce((x, y) => x + y); return num(`Cả bốn cột có tất cả bao nhiêu ${un}?`, t, { unit: un, v, hint: 'Cộng cả bốn số trong bảng.', ex: `${n.join(' + ')} = <b>${t} ${un}</b>` });
  };
  const CH = ['Chắc chắn', 'Có thể', 'Không thể'], COL = { d: 'đỏ', x: 'xanh', v: 'vàng' };
  const chance = () => {
    const k = ri(0, 4);
    if (k === 3) { const [e, a] = pick([['Gieo một xúc xắc sáu mặt, số chấm ở mặt trên là 7', 2], ['Gieo một xúc xắc sáu mặt, số chấm ở mặt trên bé hơn 7', 0], ['Gieo một xúc xắc sáu mặt, số chấm ở mặt trên là 6', 1], ['Tung đồng xu một lần, mặt ngửa ở trên', 1], ['Hôm nay là thứ Hai, ngày mai là thứ Ba', 0], ['Tháng này là tháng 4, tháng sau là tháng 3', 2]]); return choice(`Khả năng xảy ra: “${e}”`, CH, a, { row: true, hint: 'Nghĩ xem: luôn luôn xảy ra, lúc có lúc không, hay không bao giờ xảy ra?', ex: `Sự kiện này <b>${CH[a].toLowerCase()}</b> xảy ra.` }); }
    const ask = pick(['d', 'x', 'v']), oth = ['d', 'x', 'v'].filter(c => c !== ask), a = k === 4 ? 1 : k, b = a === 0 ? Array(ri(3, 5)).fill(ask) : a === 1 ? shuffle([...Array(ri(1, 3)).fill(ask), ...Array(ri(1, 3)).fill(pick(oth))]) : shuffle([oth[0], oth[1], pick(oth), pick(oth)]);
    return choice(`Không nhìn vào túi, ${pick(NAMES)} lấy ra một quả bóng. Lấy được <b>bóng ${COL[ask]}</b> là…`, CH, a, { row: true, v: T.bag(b), hint: `Trong túi có bóng ${COL[ask]} không? Có bóng màu khác không?`, ex: [`Mọi quả đều màu ${COL[ask]} nên <b>chắc chắn</b>.`, `Túi có bóng ${COL[ask]} và cả màu khác nên <b>có thể</b>.`, `Túi không có bóng ${COL[ask]} nên <b>không thể</b>.`][a] });
  };
  const bagMake = () => { const c = pick(['d', 'x', 'v']), a = ri(0, 2); return { type: 'bag', p: `Bỏ ít nhất 3 quả bóng vào túi sao cho khi lấy một quả, <b>${['chắc chắn', 'có thể (nhưng không chắc chắn)', 'không thể'][a]}</b> lấy được <b>bóng ${COL[c]}</b>`, color: c, want: a, hint: [`Muốn chắc chắn thì mọi quả trong túi đều phải màu ${COL[c]}.`, `Cần có bóng ${COL[c]} và có cả bóng màu khác.`, `Muốn không thể thì trong túi không được có bóng ${COL[c]}.`][a], ex: ['Túi chỉ toàn bóng ', 'Túi có cả màu khác và bóng ', 'Túi không được có bóng '][a] + COL[c] + '.' }; };

  /* ---------- Lộ trình ---------- */
  const E4 = 10000, E5 = 100000;
  const L = {};
  const les = (n, t, g) => (L[n] = { id: 'l3-' + n, n, t, g });
  const mix = (...ns) => ns.flatMap(n => L[n].g);
  les(45, 'Các số có bốn chữ số. Số 10 000', [build(4), readBlocks(4), write(4), place(4), expand(4), seq([1, 10, 100, 1000], E4), near(E4), build(4)]);
  les(46, 'So sánh các số trong phạm vi 10 000', [cmp(4), order(4), extreme(4), cmp(4)]);
  les(47, 'Làm quen với chữ số La Mã', [romanRead, romanWrite, romanRead, romanCmp, romanWrite]);
  les(48, 'Làm tròn số đến hàng chục, hàng trăm', [rline([10], E4), rline([100], E4), rnum([10], E4), rnum([100], E4)]);
  les(49, 'Luyện tập chung', mix(45, 46, 47, 48));
  les(50, 'Chu vi hình tam giác, tứ giác, chữ nhật, hình vuông', [periTri, periQuad, periRect, periSq, drawPeri, periBack]);
  les(51, 'Diện tích của một hình. Xăng-ti-mét vuông', [areaCount, areaCmp, areaUnit, areaCount]);
  les(52, 'Diện tích hình chữ nhật, hình vuông', [drawArea, areaRect, areaSq, areaRect, areaWord]);
  les(53, 'Luyện tập chung', mix(50, 51, 52));
  les(54, 'Phép cộng trong phạm vi 10 000', [mental(['+'], E4), colAdd(E4), colAdd(E4), addW(E4)]);
  les(55, 'Phép trừ trong phạm vi 10 000', [mental(['−'], E4), colSub(E4), colSub(E4), subW(E4)]);
  les(56, 'Nhân số có bốn chữ số với số có một chữ số', [mental(['×'], E4), colMul(E4), colMul(E4), mulW(E4)]);
  les(57, 'Chia số có bốn chữ số cho số có một chữ số', [mental([':'], E4), longdiv(E4), longdiv(E4), divW(E4)]);
  les(58, 'Luyện tập chung', [expr(E4), find(E4), ...mix(54, 55, 56, 57)]);
  les(59, 'Các số có năm chữ số. Số 100 000', [build(5), readBlocks(5), write(5), place(5), expand(5), seq([1, 10, 100, 1000, 10000 / 2], E5), near(E5), build(5)]);
  les(60, 'So sánh các số trong phạm vi 100 000', [cmp(5), order(5), extreme(5), cmp(5)]);
  les(61, 'Làm tròn số đến hàng nghìn, hàng chục nghìn', [rline([1000], E5), rline([10000], E5), rnum([1000], E5), rnum([10000], E5)]);
  les(62, 'Luyện tập chung', mix(59, 60, 61));
  les(63, 'Phép cộng trong phạm vi 100 000', [mental(['+'], E5), colAdd(E5), colAdd(E5), addW(E5)]);
  les(64, 'Phép trừ trong phạm vi 100 000', [mental(['−'], E5), colSub(E5), colSub(E5), subW(E5)]);
  les(65, 'Luyện tập chung', [find(E5), ...mix(63, 64)]);
  les(66, 'Xem đồng hồ. Tháng – năm', [clockRead, clockSet, monthDays, clockLess, clockSet, calDay]);
  les(67, 'Thực hành xem đồng hồ, xem lịch', [clockSet, digital, duration, calFind, clockRead, calDay]);
  les(68, 'Tiền Việt Nam', [moneySum, pay, exchange, changeQ, pay]);
  les(69, 'Luyện tập chung', mix(66, 67, 68));
  les(70, 'Nhân số có năm chữ số với số có một chữ số', [mental(['×'], E5), colMul(E5), colMul(E5), mulW(E5)]);
  les(71, 'Chia số có năm chữ số cho số có một chữ số', [mental([':'], E5), longdiv(E5), longdiv(E5), divW(E5)]);
  les(72, 'Luyện tập chung', [expr(E5), ...mix(70, 71)]);
  les(73, 'Thu thập, phân loại, ghi chép số liệu. Bảng số liệu', [tally, tableQ, tally, tableQ, tableQ]);
  les(74, 'Khả năng xảy ra của một sự kiện', [chance, bagMake, chance, bagMake]);
  les(75, 'Thực hành thu thập, đọc bảng số liệu', [tally, tableQ, tableQ, chance]);
  les(76, 'Ôn tập các số trong phạm vi 10 000, 100 000', mix(45, 46, 48, 59, 60, 61));
  les(77, 'Ôn tập phép cộng, phép trừ', mix(65, 54, 55));
  les(78, 'Ôn tập phép nhân, phép chia', mix(72, 56, 57));
  les(79, 'Ôn tập hình học và đo lường', mix(50, 51, 52, 66, 68));
  les(80, 'Ôn tập bảng số liệu, khả năng xảy ra', mix(73, 74));
  les(81, 'Ôn tập chung', mix(76, 77, 78, 79, 80));
  const range = (a, b) => [...Array(b - a + 1)].map((_, i) => L[a + i]);

  /* Câu nhanh cho đường ghi: ba đáp án ngắn */
  const three = (q, ans, wrong) => { const o = shuffle([ans, ...uniq(12, wrong).filter(x => x !== ans).slice(0, 2)]); return { q, opts: o, ans: o.indexOf(ans) }; };
  const quick = [
    () => { const g = mental(['+', '−', '×', ':'], pick([E4, E5]))(), a = g.boxes[0].ans, u = a % E4 ? 1000 : pick([1000, 10000]); return three(g.p.replace('Tính nhẩm', ''), fmt(a), () => fmt(Math.max(u, a + ri(-3, 3) * u))); },
    () => { const n = ri(1, 20); return three(`<span class="roman">${roman(n)}</span> là số mấy?`, String(n), () => String(Math.max(1, n + pick([-5, -2, -1, 1, 2, 5])))); },
    () => { const u = pick([10, 100, 1000]), n = roundN(u, u === 1000 ? E5 : E4), r = roundTo(n, u); return three(`Làm tròn ${fmt(n)} đến hàng ${UN[u]}`, fmt(r), () => fmt(r + pick([-1, 1, 2, -2]) * u)); },
    () => { const d = pick([4, 5]), a = nearSet(3, d), up = T.rnd() < .5, m = up ? Math.max(...a) : Math.min(...a); return { q: `Số nào ${up ? 'lớn' : 'bé'} nhất?`, opts: a.map(fmt), ans: a.indexOf(m) }; },
    () => { const a = ri(3, 9), b = ri(3, 9); return T.rnd() < .5 ? three(`Hình chữ nhật dài ${Math.max(a, b) + 1} cm, rộng ${Math.min(a, b)} cm. Diện tích?`, (Math.max(a, b) + 1) * Math.min(a, b) + ' cm²', () => Math.max(2, (Math.max(a, b) + 1) * Math.min(a, b) + ri(-6, 6)) + ' cm²') : three(`Hình vuông cạnh ${a} cm. Chu vi?`, a * 4 + ' cm', () => (a * 4 + pick([-4, -2, 2, 4, a])) + ' cm'); }
  ];

  T.courses = T.courses || {};
  T.addCourse = c => (T.courses[c.id] = c);
  T.addCourse({
    id: 'l3k2', code: '3', grade: 3, subject: 'Toán', scratch: true, name: 'Toán lớp 3 – Học kỳ 2', quick,
    note: 'Nội dung theo mục lục Toán 3 tập hai (bộ Kết nối tri thức), Bài 45–81.',
    stations: [
      { id: 'laocai', name: 'Lào Cai', topic: 'Các số đến 10 000', lessons: range(45, 49) },
      { id: 'hanoi', name: 'Hà Nội', topic: 'Chu vi, diện tích một số hình phẳng', lessons: range(50, 53) },
      { id: 'ninhbinh', name: 'Ninh Bình', topic: 'Cộng, trừ, nhân, chia trong phạm vi 10 000', lessons: range(54, 58) },
      { id: 'vinh', name: 'Vinh', topic: 'Các số đến 100 000', lessons: range(59, 62) },
      { id: 'hue', name: 'Huế', topic: 'Cộng, trừ trong phạm vi 100 000', lessons: range(63, 65) },
      { id: 'danang', name: 'Đà Nẵng', topic: 'Xem đồng hồ. Tháng – năm. Tiền Việt Nam', lessons: range(66, 69) },
      { id: 'quynhon', name: 'Quy Nhơn', topic: 'Nhân, chia trong phạm vi 100 000', lessons: range(70, 72) },
      { id: 'nhatrang', name: 'Nha Trang', topic: 'Làm quen với thống kê, xác suất', lessons: range(73, 75) },
      { id: 'saigon', name: 'Sài Gòn', topic: 'Ôn tập cuối năm', lessons: range(76, 81) }
    ]
  });
})();
