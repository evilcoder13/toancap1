/* TIẾNG VIỆT 3 – HỌC KỲ 2. Tên bài và phạm vi kiến thức theo mục lục Tiếng Việt 3 tập hai (Kết nối tri thức).
   Đoạn đọc, câu ví dụ, câu hỏi do dự án tự soạn. Quy ước ngân hàng chính tả: "[đúng|sai|sai]". */
(function () {
  const T = window.T, { pick, shuffle } = T, { deck, choice, some, slot, arrange } = T.lang;
  const B = s => s.split(';').map(x => x.trim());
  const SP = {
    'ch/tr': 'bầu [tr|ch]ời; vầng [tr|ch]ăng; cây [tr|ch]e; con [tr|ch]âu; buổi [ch|tr]iều; [ch|tr]im sẻ; [ch|tr]ăm chỉ; bức [tr|ch]anh; quả [ch|tr]anh; mái [ch|tr]èo; [tr|ch]èo cây; câu [ch|tr]uyện; [tr|ch]uyền bóng; đôi [ch|tr]ân',
    'at/ac': 'bãi c[át|ác]; c[ác|át] bạn; thơm ng[át|ác]; bản nh[ạc|ạt]; màu nh[ạt|ạc]; ca h[át|ác]; th[ác|át] nước; h[ạt|ạc] thóc; kh[ác|át] nhau; b[át|ác] cơm; b[ác|át] sĩ; bóng m[át|ác]',
    's/x': 'hoa [s|x]en; dòng [s|x]ông; [x|s]e đạp; [s|x]ương mù; mùa [x|s]uân; ngôi [s|x]ao; [x|s]inh đẹp; [s|x]ư tử; [s|x]ầu riêng; [x|s]à phòng; con [s|x]uối; [x|s]ay lúa',
    'ăt/ăc': 'm[ặt|ặc] trời; m[ặc|ặt] áo; b[ắt|ắc] tay; phương b[ắc|ắt]; đ[ặt|ặc] tên; th[ắt|ắc] lưng; màu s[ắc|ắt]; s[ắt|ắc] thép; nh[ắc|ắt] nhở; c[ắt|ắc] giấy; gi[ặt|ặc] quần áo; đôi m[ắt|ắc]',
    'iêu/ươu': 'con h[ươu|iêu]; buổi ch[iều|ườu]; ốc b[ươu|iêu]; cánh d[iều|ườu]; chim kh[ướu|iếu]; h[iểu|ưởu] bài; chai r[ượu|iệu]; nh[iều|ườu] màu; th[iếu|ướu] nhi; năng kh[iếu|ướu]',
    'r/d/gi': '[gi|r|d]ó thổi; cặp [d|r|gi]a; [r|d|gi]ừng cây; [gi|d|r]a đình; [r|d|gi]au muống; [d|gi|r]ưa hấu; [gi|d|r]ấc mơ; cái [r|d|gi]ổ; [d|r|gi]ế mèn; cô [gi|d|r]áo; con [r|d|gi]ùa; quả [d|gi|r]ừa; [gi|d|r]ọt nước; nhảy [d|r|gi]ây',
    'in/inh': 'thông m[inh|in]; quả ch[ín|ính]; x[inh|in] đẹp; t[in|inh] tức; b[ình|ìn] hoa; máy t[ính|ín]; nh[ìn|ình] thấy; x[in|inh] phép; đèn p[in|inh]; gia đ[ình|ìn]; k[ính|ín] trọng; màn h[ình|ìn]',
    'l/n': '[n|l]ắng vàng; [l|n]á cây; quả [n|l]a; [l|n]àng quê; [n|l]úi cao; [l|n]úa chín; [n|l]ón lá; con [l|n]ừa; [n|l]ước suối; ngọn [l|n]ửa; chiếc [l|n]ược; [n|l]ấu cơm',
    'dấu hỏi/dấu ngã': 'ngh[ỉ|ĩ] hè; suy ngh[ĩ|ỉ]; ng[ã|ả] ba; v[ẽ|ẻ] tranh; vui v[ẻ|ẽ]; d[ũ|ủ]ng cảm; m[ở|ỡ] cửa; m[ũ|ủ] len; c[ử|ữ]a sổ; s[ữ|ử]a chua; s[ử|ữ]a xe; ch[ỉ|ĩ] đường; áo c[ũ|ủ]; c[ủ|ũ] cà rốt; đẹp đ[ẽ|ẻ]',
    'iu/ưu': 'c[ứu|íu] hoả; d[ịu|ựu] dàng; quả l[ựu|ịu]; con c[ừu|ìu]; nhỏ x[íu|ứu]; l[ưu|iu] luyến; b[ưu|iu] thiếp; cái r[ìu|ừu]; b[ĩu|ữu] môi; ch[ịu|ựu] khó; m[ưu|iu] trí',
    'im/iêm': 'con ch[im|iêm]; quả t[im|iêm]; thanh k[iếm|ím]; cái l[iềm|ìm]; k[iểm|ỉm] tra; t[iêm|im] phòng; đ[iểm|ỉm] mười; h[iếm|ím] có; m[ỉm|iểm] cười; màu t[ím|iếm]; cái k[im|iêm]',
    'v/d': '[v|d]ui vẻ; [d|v]ũng cảm; [v|d]ườn rau; [d|v]ưa hấu; con [v|d]ịt; quả [d|v]ừa; [v|d]ẽ tranh; [d|v]ây thừng; con [v|d]oi; đôi [d|v]ép; quyển [v|d]ở',
    'ươc/ươt': 'n[ước|ướt] mát; cái th[ước|ướt]; tr[ượt|ược] băng; m[ượt|ược] mà; b[ước|ướt] chân; v[ượt|ược] qua; cái l[ược|ượt]; mơ [ước|ướt]; r[ước|ướt] đèn; l[ướt|ước] sóng; đ[ược|ượt] khen',
    'ai/ay': 'bàn t[ay|ai]; đôi t[ai|ay]; m[áy|ái] bay; m[ái|áy] nhà; ng[ày|ài] mai; hoa m[ai|ay]; ch[ạy|ại] nhanh; b[ài|ày] hát; c[ái|áy] bàn; nh[ảy|ải] dây; bên tr[ái|áy]'
  };
  const parse = s => { const m = s.match(/^(.*)\[(.+)\](.*)$/), o = m[2].split('|'); return { a: m[1], o, b: m[3], ok: m[1] + o[0] + m[3], bad: o.slice(1).map(x => m[1] + x + m[3]) }; };
  const spell = k => {
    const E = B(SP[k]).map(parse), d1 = deck(E), d2 = deck(E), d3 = deck(E), cons = !/dấu/.test(k) && E.every(e => k.split('/').includes(e.o[0])), hint = `Đọc to từng tiếng để phân biệt <b>${k}</b>, rồi nghĩ tới nghĩa của từ.`;
    const fill = () => { const e = d1(); return choice(`Chọn phần còn thiếu <span class="big">${e.a}${slot}${e.b}</span>`, e.o[0], e.o.slice(1), { row: true, hint, ex: `Viết đúng: <b>${e.ok}</b>` }); };
    const right = () => { const e = d2(), w = some(E.filter(x => x !== e), 2).map(x => pick(x.bad)); return choice('Từ nào viết <b>đúng</b> chính tả?', e.ok, [...w, pick(e.bad)], { hint, ex: `Viết đúng: <b>${e.ok}</b>` }); };
    const wrong = () => { const e = d3(), w = some(E.filter(x => x !== e), 3).map(x => x.ok), b = pick(e.bad); return choice('Từ nào viết <b>sai</b> chính tả?', b, w, { hint, ex: `Phải viết là <b>${e.ok}</b>` }); };
    const sort = () => { const it = shuffle(E).slice(0, 6), g = k.split('/'); return { type: 'sort', p: `Xếp mỗi từ vào ô <b>${g.join('</b> hoặc <b>')}</b>`, groups: g, items: it.map(e => [`${e.a}…${e.b}`, g.indexOf(e.o[0])]), hint, ex: it.map(e => e.ok).join(', ') }; };
    return cons ? [fill, right, sort, wrong] : [fill, right, wrong];
  };

  const PL = B('Hà Nội; Đà Nẵng; Cần Thơ; Nha Trang; Đà Lạt; Lào Cai; Quảng Ninh; Điện Biên; Cà Mau; Phú Thọ; Nghệ An; Hải Phòng'), FR = B('Y-éc-xanh; Lu-i Pa-xtơ; An-đéc-xen; Mát-xcơ-va; Pa-ri; Tô-mát Ê-đi-xơn; Ô-lim-pích; Xi-ôn-cốp-xki; Niu Di-lân; Lốt Ăng-giơ-lét');
  const cap = s => s[0].toUpperCase() + s.slice(1), dP = deck(PL), dF = deck(FR);
  const place = () => { const n = dP(), [a, b] = n.split(' '); return choice('Tên riêng nào viết <b>đúng</b>?', n, [`${a} ${b.toLowerCase()}`, `${a.toLowerCase()} ${b}`, n.toLowerCase()], { hint: 'Tên địa lí Việt Nam: viết hoa chữ cái đầu của <b>mỗi tiếng</b>.', ex: `Viết đúng: <b>${n}</b>` }); };
  const foreign = () => { const n = dF(); return choice('Tên riêng nước ngoài nào viết <b>đúng</b>?', n, [...new Set([n.split('-').map(cap).join('-'), n.toLowerCase(), n.replace(/-/g, ' ')])].filter(x => x !== n), { hint: 'Viết hoa chữ cái đầu của mỗi bộ phận tên; giữa các tiếng trong cùng bộ phận có dấu gạch nối.', ex: `Viết đúng: <b>${n}</b>` }); };

  /* ---------- Từ ngữ ---------- */
  const MR = {
    'chỉ hiện tượng tự nhiên': ['mưa; nắng; gió; bão; sấm; chớp; lũ lụt; sương mù; cầu vồng; tuyết', 'bàn ghế; cái quạt; xe đạp; quyển vở; ngôi nhà; đôi giày; cây bút'],
    'chỉ cảnh núi rừng': ['đỉnh núi; sườn đồi; khe suối; thác nước; hang động; rừng rậm; vách đá; thung lũng', 'bãi biển; vỉa hè; toà nhà; sân bay; bến cảng; ngã tư; siêu thị'],
    'chỉ hoạt động giao tiếp': ['trò chuyện; chào hỏi; cảm ơn; xin lỗi; gọi điện; nhắn tin; viết thư; hỏi thăm', 'trồng cây; đá bóng; nấu cơm; ngủ trưa; quét nhà; bơi lội; leo núi'],
    'gần nghĩa với “đất nước”': ['Tổ quốc; giang sơn; non sông; quốc gia; nước non', 'khu phố; ngôi nhà; lớp học; khu vườn; bến xe; sân trường'],
    'chỉ hoạt động trong lễ hội': ['rước kiệu; dâng hương; đua thuyền; múa lân; đấu vật; đánh trống hội', 'làm bài tập; họp lớp; đi chợ; gặt lúa; dọn nhà; khám bệnh'],
    'chỉ sự vật có trong thiên nhiên trên Trái Đất': ['đại dương; sa mạc; núi lửa; rừng cây; biển cả; sông ngòi; đồng cỏ', 'bút chì; máy tính; áo khoác; xe máy; ti vi; cái kéo; tủ lạnh']
  };
  const vocab = k => {
    const [A, X] = MR[k].map(B), d = deck(A), hint = `Đọc từng từ và hỏi: từ này có ${k} không?`;
    return [() => { const a = d(); return choice(`Từ nào ${k}?`, a, some(X, 3), { hint, ex: `Từ ${k}: <b>${a}</b>` }); },
      () => { const x = pick(X); return choice(`Từ nào <b>không</b> ${k}?`, x, some(A, 3), { hint, ex: `<b>${x}</b> không thuộc nhóm này.` }); },
      () => { const a = some(A, 3), x = some(X, 3); return { type: 'sort', p: `Từ nào ${k}? Xếp vào đúng ô`, groups: ['Đúng', 'Không'], items: shuffle([...a.map(t => [t, 0]), ...x.map(t => [t, 1])]), hint, ex: `Từ ${k}: <b>${a.join(', ')}</b>` }; }];
  };
  const SY = B('chăm chỉ=siêng năng; dũng cảm=gan dạ; bao la=mênh mông; yên tĩnh=vắng lặng; ngăn nắp=gọn gàng; giúp đỡ=hỗ trợ; vui mừng=phấn khởi; to=lớn; bé=nhỏ; nhanh=mau; lười biếng=lười nhác; trông=nhìn; thông minh=sáng dạ; hiền lành=hiền hậu; xinh=đẹp').map(x => x.split('=')), dS = deck(SY);
  const syn1 = () => { const [a, b] = dS(); return choice(`Từ nào có nghĩa <b>giống</b> với từ “${a}”?`, b, some(SY.filter(x => x[0] !== a), 3).map(x => pick(x)), { hint: `Thử thay từ “${a}” trong một câu xem nghĩa có đổi không.`, ex: `<b>${a}</b> và <b>${b}</b> có nghĩa giống nhau.` }); };
  const synM = () => { const p = some(SY, 4); return { type: 'match', p: 'Nối hai từ có nghĩa giống nhau', pairs: p, hint: 'Hai từ giống nghĩa thường thay được cho nhau trong câu.', ex: p.map(x => x.join(' – ')).join('; ') }; };

  /* ---------- Câu ---------- */
  const PH = { // các phần của câu, * đánh dấu bộ phận trả lời
    'Khi nào?': '*Mùa xuân,/hoa đào/nở rộ.; *Buổi sáng,/đàn chim/hót ríu rít.; Em/đi học bơi/*vào mùa hè.; *Tối qua,/cả nhà em/đi xem xiếc.; Chúng em/chào cờ/*vào sáng thứ Hai.; *Khi trời tạnh mưa,/cầu vồng/hiện ra.; *Đêm rằm,/trăng/sáng vằng vặc.',
    'Ở đâu?': '*Trên cành cây,/chú sóc/chuyền thoăn thoắt.; Các bạn/đá bóng/*ở sân trường.; *Dưới ao,/đàn vịt/bơi lội.; Ông em/trồng rau/*ở sau nhà.; *Trong rừng,/con suối/chảy róc rách.; Bé Na/ngồi học/*bên cửa sổ.; *Ngoài khơi,/những con thuyền/thả lưới.',
    'Bằng gì?': 'Bố/đi làm/*bằng xe đạp.; Voi/hút nước/*bằng vòi.; Chiếc bàn này/được làm/*bằng gỗ.; Em/vẽ tranh/*bằng bút sáp màu.; Chim/làm tổ/*bằng rơm khô.; Bà/quét sân/*bằng chổi tre.; Người Việt/ăn cơm/*bằng đũa.',
    'Để làm gì?': 'Em/tập thể dục/*để khoẻ mạnh.; Ong/bay đi khắp nơi/*để tìm mật.; Lớp em/trồng cây/*để sân trường mát hơn.; Mẹ/đi chợ/*để mua rau.; Bác nông dân/dậy sớm/*để ra đồng.; Chúng em/quyên góp sách/*để tặng bạn vùng cao.; Minh/để dành tiền/*để mua truyện.'
  };
  const PQ = Object.fromEntries(Object.entries(PH).map(([k, v]) => [k, B(v).map(s => { const p = s.split('/'), i = p.findIndex(x => x[0] === '*'); return { p: p.map(x => x.replace('*', '')), i }; })]));
  const strip = s => s.replace(/[.,]$/, '');
  const phrase = (...ks) => {
    const all = ks.flatMap(k => PQ[k].map(e => ({ k, ...e }))), d = deck(all), d2 = deck(all), H = { 'Khi nào?': 'thời gian', 'Ở đâu?': 'nơi chốn', 'Bằng gì?': 'phương tiện, chất liệu', 'Để làm gì?': 'mục đích' };
    return [() => { const e = d(); return choice(`Bộ phận in đậm trả lời câu hỏi nào? <span class="sent">${e.p.map((x, i) => i === e.i ? `<b>${x}</b>` : x).join(' ')}</span>`, e.k, Object.keys(PQ).filter(x => x !== e.k), { hint: 'Khi nào: thời gian. Ở đâu: nơi chốn. Bằng gì: phương tiện, chất liệu. Để làm gì: mục đích.', ex: `“${strip(e.p[e.i])}” chỉ ${H[e.k]}, trả lời câu hỏi <b>${e.k}</b>` }); },
      () => { const e = d2(); return choice(`Bộ phận nào trả lời câu hỏi <b>${e.k}</b> <span class="sent">${e.p.join(' ')}</span>`, strip(e.p[e.i]), e.p.filter((_, i) => i !== e.i).map(strip), { col: true, hint: `Tìm phần câu chỉ ${H[e.k]}.`, ex: `<b>${strip(e.p[e.i])}</b> trả lời câu hỏi ${e.k}` }); }];
  };
  const KC = {
    'Câu kể': ['.', 'Em đang tưới cây trong vườn; Hôm nay trời nhiều mây; Lớp em có ba mươi bạn; Ông kể chuyện cho cháu nghe; Con mèo nằm ngủ bên bếp; Chủ nhật, nhà em về quê; Đàn cò bay qua cánh đồng'],
    'Câu hỏi': ['?', 'Bạn tên là gì; Mấy giờ thì tàu chạy; Vì sao bầu trời có màu xanh; Ai đã trồng cây bàng này; Cậu có thích đọc sách không; Bao giờ lớp mình đi tham quan; Con đã làm xong bài chưa'],
    'Câu cảm': ['!', 'Ôi, bông hoa này đẹp quá; A, cầu vồng kìa, đẹp thật; Chà, em bé đáng yêu quá; Trời ơi, nóng quá; Ôi, biển rộng ghê; Bạn hát hay tuyệt; Chao ôi, cảnh núi rừng đẹp làm sao'],
    'Câu khiến': ['!', 'Con hãy đóng cửa lại nhé; Các bạn đừng hái hoa; Em hãy giữ trật tự nào; Chúng mình cùng trồng cây đi; Cháu đừng chạy ra đường nhé; Bạn hãy cho tớ mượn bút với; Đừng vứt rác xuống sông']
  };
  const KE = Object.entries(KC).flatMap(([k, [m, s]]) => B(s).map(x => ({ k, m, s: x }))), KH = 'Câu kể để kể, tả (dấu chấm). Câu hỏi để hỏi (dấu chấm hỏi). Câu cảm bộc lộ cảm xúc: ôi, quá, thật (dấu chấm than). Câu khiến để yêu cầu, đề nghị: hãy, đừng, nhé (dấu chấm than).';
  const kinds = (...ks) => {
    const all = KE.filter(e => ks.includes(e.k)), d = deck(all), d2 = deck(all);
    return [() => { const e = d(); return choice(`Đây là kiểu câu gì? <span class="sent">${e.s}${e.m}</span>`, e.k, Object.keys(KC).filter(x => x !== e.k), { hint: KH, ex: `Đây là <b>${e.k.toLowerCase()}</b>.` }); },
      () => { const e = d2(); return choice(`Chọn dấu câu cho cuối câu <span class="sent">${e.s} ${slot}</span>`, e.m, ['.', '?', '!'].filter(x => x !== e.m), { row: true, hint: KH, ex: `${e.k}: <b>${e.s}${e.m}</b>` }); },
      () => { const g = ks.length > 2 ? some(ks, 2) : ks, it = shuffle(g.flatMap((k, i) => some(KE.filter(e => e.k === k), 2).map(e => [e.s + e.m, i]))); return { type: 'sort', p: 'Xếp mỗi câu vào đúng kiểu câu', groups: g, items: it, hint: KH, ex: g.map((k, i) => `${k}: ${it.filter(x => x[1] === i).map(x => x[0]).join(' ')}`).join('<br>') }; }];
  };
  const SS = B('trắng như=bông; nhanh như=sóc; chậm như=rùa; khoẻ như=voi; đỏ như=son; đen như=than; ngọt như=đường; hiền như=Bụt; đông như=kiến; cay như=ớt; nhẹ như=lông hồng').map(x => x.split('=')), dSS = deck(SS);
  const SC = B('Mặt trăng|tròn|như|cái đĩa; Tán bàng|xoè rộng|như|chiếc ô; Cánh đồng lúa chín|vàng|như|tấm thảm; Tiếng suối|trong|như|tiếng hát; Hàng cau|đứng thẳng|tựa|những chú lính gác; Giọt sương|long lanh|như|hạt ngọc; Đôi mắt bé|tròn xoe|như|hai hòn bi; Mây|trắng xốp|như|kẹo bông').map(x => x.split('|')), dC = deck(SC), dC2 = deck(SC), NC = B('Mặt trăng nhô lên sau rặng tre.; Bà em trồng nhiều hoa cúc.; Dòng suối chảy qua bản làng.; Hàng cây rợp bóng bên đường.; Những đám mây trôi về phía tây.');
  const comp = [
    () => { const e = dC(), k = T.ri(0, 1), a = k ? e[3] : e[2]; return choice(`${k ? `“${e[0]}” được so sánh với gì?` : 'Từ nào dùng để so sánh trong câu?'} <span class="sent">${e.join(' ')}.</span>`, a, k ? some(SC.map(x => x[3]), 3, [a]) : [e[1], e[0].toLowerCase(), e[3]], { hint: 'Trong câu so sánh, từ “như”, “tựa”, “giống”… nối hai sự vật được so sánh.', ex: `<b>${e[0]}</b> được so sánh với <b>${e[3]}</b> bằng từ “${e[2]}”.` }); },
    () => { const e = dC2(); return choice('Câu nào có hình ảnh <b>so sánh</b>?', e.join(' ') + '.', some(NC, 2), { col: true, hint: 'Tìm câu có từ “như”, “tựa”, “giống”…', ex: `<b>${e.join(' ')}.</b>` }); },
    () => { const e = dSS(); return choice(`Hoàn thành hình ảnh so sánh quen thuộc <span class="big">${e[0]} ${slot}</span>`, e[1], some(SS.map(x => x[1]), 3, [e[1]]), { hint: 'Nghĩ xem vật nào nổi tiếng nhất về đặc điểm đó.', ex: `<b>${e.join(' ')}</b>` }); },
    () => { const p = some(SS, 4); return { type: 'match', p: 'Nối để được hình ảnh so sánh', pairs: p, hint: 'Vật nào nổi bật nhất về đặc điểm đó?', ex: p.map(x => x.join(' ')).join('; ') }; }];

  const MK = {
    'dấu gạch ngang': ['–', 'đánh dấu lời nói của nhân vật khi đối thoại', 'Bà hỏi:<br>□ Cháu ăn cơm chưa?; Nam reo lên:<br>□ Tớ tìm thấy rồi!; Thỏ con đáp:<br>□ Cháu cảm ơn bác Gấu ạ.; Cô giáo nhắc:<br>□ Các em xếp hàng nhé.; Lan thì thầm:<br>□ Có con bướm đậu trên vai cậu kìa.'],
    'dấu ngoặc kép': ['“ ”', 'đánh dấu lời nói trực tiếp hoặc lời được trích dẫn', 'Mẹ dặn em: □Con nhớ mang ô nhé!□; Thầy giáo khen: □Lớp mình hôm nay rất ngoan.□; Ông thường bảo: □Có công mài sắt, có ngày nên kim.□; Rùa nói với Thỏ: □Tớ sẽ cố gắng hết sức.□; Trên cổng trường có dòng chữ: □Dạy tốt, học tốt□.'],
    'dấu hai chấm': [':', 'báo hiệu phần liệt kê hoặc lời nói đứng ngay sau', 'Trong cặp em có nhiều đồ dùng□ sách, vở, bút và thước.; Vườn nhà bà có đủ loại quả□ cam, bưởi, na, ổi.; Một năm có bốn mùa□ xuân, hạ, thu, đông.; Lớp em trồng ba loại hoa□ hồng, cúc và lan.; Bữa sáng của em gồm□ bánh mì, trứng và sữa.'],
    'dấu phẩy': [',', 'ngăn cách các từ ngữ cùng loại hoặc ngăn cách bộ phận chỉ thời gian, nơi chốn ở đầu câu', 'Mẹ mua cam□ bưởi và xoài.; Buổi sáng□ em tập thể dục cùng bố.; Bạn Hoa chăm chỉ□ hiền lành và tốt bụng.; Trên cành cây□ chim hót líu lo.; Em thích vẽ□ hát và đá cầu.']
  };
  const marks = (...ks) => {
    const all = ks.flatMap(k => B(MK[k][2]).map(s => ({ k, s }))), d = deck(all), dk = deck(ks);
    return [() => { const e = d(), m = MK[e.k][0]; return choice(`Chọn dấu câu thích hợp <span class="sent">${e.s.replace(/□/g, slot)}</span>`, m, some(Object.values(MK).map(x => x[0]), 2, [m]), { row: true, hint: `Nhớ lại: ${Object.entries(MK).map(([k, v]) => `${k} ${v[1]}`).join('; ')}.`, ex: `Dùng <b>${e.k}</b> để ${MK[e.k][1]}.` }); },
      () => { const k = dk(); return choice(`<b>${cap(k)}</b> dùng để làm gì?`, cap(MK[k][1]), some(Object.keys(MK), 2, [k]).map(x => cap(MK[x][1])), { col: true, hint: 'Nhớ lại một câu em từng đọc có dấu này.', ex: `${cap(k)} dùng để <b>${MK[k][1]}</b>.` }); }];
  };

  const SE = B('Mặt trời/nhô lên/từ phía/đông.; Đàn cá/bơi/dưới/hồ nước.; Bà em/kể chuyện/cổ tích/rất hay.; Chú mèo/nằm sưởi nắng/trên/mái nhà.; Chúng em/chăm sóc/cây non/trong vườn trường.; Gió/thổi/qua/khe cửa.; Mẹ/mua cho em/một quyển/truyện tranh.; Bác bảo vệ/đánh trống/báo giờ/vào lớp.; Ánh trăng/chiếu sáng/khắp/xóm làng.; Quê em/có/dòng sông/xanh mát.').map(s => s.split('/')), dE = deck(SE);
  const sent = () => { const t = dE(); return arrange('Sắp xếp các từ ngữ thành câu', t, { hint: 'Từ viết hoa đứng đầu câu; từ có dấu chấm đứng cuối câu.', ex: `<b>${t.join(' ')}</b>` }); };

  const PA = [
    ['Sáng Chủ nhật, lớp em đi trồng cây.', 'Đầu tiên, chúng em đào một cái hố nhỏ.', 'Sau đó, cả nhóm đặt cây xuống và lấp đất.', 'Cuối cùng, em tưới nước cho cây.'],
    ['Hôm qua, em tự làm một chiếc diều.', 'Trước hết, em vót hai thanh tre làm khung.', 'Tiếp theo, em dán giấy màu lên khung.', 'Cuối cùng, em buộc dây và mang diều ra đồng thả.'],
    ['Em rất yêu cánh đồng quê em.', 'Buổi sáng, cánh đồng phủ một lớp sương mỏng.', 'Trưa đến, nắng làm lúa vàng rực lên.', 'Chiều về, từng đàn cò bay qua cánh đồng tìm chỗ ngủ.'],
    ['Nhân vật em thích nhất là chú Rùa trong truyện Rùa và Thỏ.', 'Lúc đầu, Rùa biết mình chạy chậm hơn Thỏ.', 'Nhưng suốt cuộc đua, Rùa vẫn kiên trì bước đi.', 'Vì thế, cuối cùng Rùa đã về đích trước.'],
    ['Ước mơ của em là trở thành bác sĩ.', 'Em có ước mơ ấy từ lần được bác sĩ chữa khỏi bệnh.', 'Để thực hiện ước mơ đó, bây giờ em chăm chỉ học tập.', 'Mai này, em sẽ chữa bệnh cho thật nhiều người.'],
    ['Chiều thứ Sáu, lớp em dọn rác ở bờ hồ.', 'Trước tiên, cô giáo phát găng tay cho cả lớp.', 'Rồi chúng em chia nhau nhặt rác bỏ vào túi.', 'Khi xong việc, bờ hồ sạch đẹp hẳn lên.']
  ], dA = deck(PA);
  const para = () => { const t = dA(); return arrange('Sắp xếp các câu thành đoạn văn', t, { block: true, hint: 'Câu giới thiệu đứng đầu. Chú ý các từ: đầu tiên, sau đó, cuối cùng, sáng, chiều…', ex: t.join(' ') }); };

  /* ---------- Đọc hiểu: đoạn văn tự soạn, đáp án đúng đứng đầu ---------- */
  const RD = {
    1: [['Cơn mưa đầu hạ', 'Buổi trưa, trời đang nắng gắt bỗng tối sầm lại. Gió thổi ào ào, lá bàng bay khắp sân. Rồi mưa trút xuống, gõ lộp bộp trên mái tôn. Bé Na đứng bên cửa sổ, xoè tay hứng những giọt nước mát lạnh. Mưa tạnh, một dải cầu vồng hiện ra sau rặng tre.', ['Trước cơn mưa, bầu trời thay đổi thế nào?', 'Đang nắng bỗng tối sầm', 'Đang tối bỗng sáng', 'Đầy sao'], ['Bé Na làm gì khi trời mưa?', 'Xoè tay hứng nước mưa', 'Chạy ra sân chơi', 'Đi ngủ'], ['Khi mưa tạnh, điều gì hiện ra?', 'Dải cầu vồng', 'Ông trăng', 'Đàn cò']],
      ['Cây bàng trước ngõ', 'Mùa đông, cây bàng trước ngõ trụi lá, cành khẳng khiu. Xuân sang, những chồi non nhú lên như ngọn nến xanh. Mùa hè, tán bàng xoè rộng như chiếc ô, che mát cho lũ trẻ ngồi chơi. Thu đến, lá bàng chuyển dần sang màu đỏ.', ['Cây bàng trụi lá vào mùa nào?', 'Mùa đông', 'Mùa xuân', 'Mùa hè'], ['Tán bàng mùa hè được so sánh với gì?', 'Chiếc ô', 'Ngọn nến', 'Ngôi nhà'], ['Mùa thu, lá bàng có màu gì?', 'Màu đỏ', 'Màu tím', 'Màu trắng']],
      ['Voi con ra suối', 'Voi con theo mẹ ra suối. Thấy nước trong veo, chú lội ào xuống, làm đàn cá sợ hãi bơi đi hết. Voi mẹ bảo: “Con đi nhẹ thôi, suối là nhà của cá mà.” Voi con hiểu ra, rón rén bước. Một lát sau, đàn cá lại tung tăng quanh chân chú.', ['Vì sao đàn cá bơi đi hết?', 'Vì voi con lội ào xuống suối', 'Vì trời đổ mưa', 'Vì voi mẹ đuổi cá'], ['Voi mẹ nhắc con điều gì?', 'Đi nhẹ thôi', 'Bắt cá về ăn', 'Uống thật nhiều nước'], ['Vì sao đàn cá quay lại?', 'Vì voi con đã đi nhẹ nhàng', 'Vì suối cạn nước', 'Vì voi con bỏ về']]],
    2: [['Chiếc ô của Minh', 'Tan học, trời mưa to. Minh có ô, còn Hà thì quên mang. Nhà Hà ở cuối làng, xa hơn nhà Minh. Minh che ô đưa Hà về tận cổng rồi mới quay lại nhà mình. Áo Minh ướt một bên vai, nhưng cậu thấy rất vui.', ['Vì sao Hà cần đi chung ô?', 'Vì Hà quên mang ô', 'Vì ô của Hà bị rách', 'Vì Hà bị đau chân'], ['Minh đã làm gì?', 'Đưa Hà về tận nhà', 'Cho Hà mượn áo mưa', 'Chờ mưa tạnh'], ['Câu chuyện khen Minh điều gì?', 'Biết giúp đỡ bạn', 'Học giỏi', 'Chạy nhanh']],
      ['Lan tập nhảy dây', 'Lan nhảy dây hay bị vấp. Các bạn nhảy được mấy chục cái, còn Lan chỉ nhảy được ba cái. Chiều nào Lan cũng ra sân tập. Ngày đầu được năm cái, tuần sau được hai mươi cái. Đến hội thao, Lan nhảy liền một trăm cái, cả lớp vỗ tay vang dội.', ['Lúc đầu Lan nhảy được mấy cái?', 'Ba cái', 'Năm cái', 'Hai mươi cái'], ['Nhờ đâu Lan nhảy giỏi?', 'Chiều nào cũng tập', 'Có dây mới', 'Được bạn nhảy hộ'], ['Bài đọc khuyên em điều gì?', 'Kiên trì luyện tập', 'Đừng chơi thể thao', 'Chỉ làm việc dễ']],
      ['Đàn kiến và hạt gạo', 'Kiến Con tìm thấy một hạt gạo to. Nó đẩy mãi mà hạt gạo không nhúc nhích. Kiến Con chạy về gọi các bạn. Bốn chú kiến cùng ghé vai, hô: “Một, hai, ba!” Hạt gạo lăn dần về tổ. Tối ấy, cả đàn có một bữa thật ngon.', ['Kiến Con tìm thấy gì?', 'Một hạt gạo', 'Một chiếc lá', 'Một giọt mật'], ['Khi không đẩy nổi, Kiến Con làm gì?', 'Về gọi các bạn', 'Bỏ hạt gạo lại', 'Ngồi khóc'], ['Bài đọc cho thấy điều gì?', 'Đoàn kết thì làm được việc khó', 'Kiến rất lười', 'Gạo rất nhẹ']]],
    3: [['Phiên chợ vùng cao', 'Chợ họp vào sáng Chủ nhật, bên sườn núi. Từ tờ mờ sáng, người các bản đã gùi rau, ngô, mật ong xuống chợ. Váy áo thổ cẩm rực rỡ như một vườn hoa. Tiếng khèn dìu dặt vang lên từ góc chợ. Em thích nhất được mẹ mua cho chiếc bánh ngô nóng hổi.', ['Chợ họp vào lúc nào?', 'Sáng Chủ nhật', 'Tối thứ Bảy', 'Trưa thứ Hai'], ['Váy áo thổ cẩm được so sánh với gì?', 'Một vườn hoa', 'Một dòng suối', 'Đàn bướm'], ['Bạn nhỏ thích nhất điều gì?', 'Được mua bánh ngô', 'Được thổi khèn', 'Được đi ngựa']],
      ['Gói bánh chưng', 'Hai mươi tám Tết, cả nhà quây quần gói bánh chưng. Bố lau lá dong, mẹ đãi đỗ, bà gói những chiếc bánh vuông vắn. Bà gói cho em một chiếc bé xíu. Đêm ấy, em ngồi bên bếp lửa hồng, nghe bà kể chuyện ngày xưa và chờ bánh chín.', ['Cả nhà làm gì vào hai mươi tám Tết?', 'Gói bánh chưng', 'Đi chợ hoa', 'Trồng cây'], ['Ai là người gói bánh?', 'Bà', 'Bố', 'Em'], ['Ban đêm, bạn nhỏ làm gì bên bếp lửa?', 'Nghe bà kể chuyện', 'Học bài', 'Lau lá dong']],
      ['Cây đa làng em', 'Đầu làng em có cây đa đã mấy trăm tuổi. Rễ cây nổi lên mặt đất như những con rắn khổng lồ. Trưa hè, các bác nông dân ngồi nghỉ dưới gốc đa, uống bát nước chè xanh. Đi xa về, thấy bóng đa là biết sắp tới nhà.', ['Cây đa ở đâu?', 'Đầu làng', 'Giữa chợ', 'Trong sân trường'], ['Rễ đa được so sánh với gì?', 'Những con rắn khổng lồ', 'Những sợi dây', 'Những cánh tay'], ['Thấy bóng đa, người đi xa biết điều gì?', 'Sắp về tới nhà', 'Trời sắp mưa', 'Sắp đến chợ']]],
    4: [['Chai nhựa đi lạc', 'Một chai nhựa bị vứt bên bờ biển. Sóng cuốn chai ra xa, suýt làm một chú rùa nuốt nhầm. May sao, bạn Tí đi nhặt rác nhìn thấy và vớt chai lên. Tí rửa sạch, cắt đôi chai rồi trồng vào đó một cây hoa mười giờ. Chai nhựa giờ đã có ích.', ['Vì sao chai nhựa nguy hiểm cho rùa?', 'Rùa có thể nuốt nhầm', 'Chai rất nóng', 'Chai làm rùa lạc đường'], ['Tí dùng chai nhựa để làm gì?', 'Trồng hoa', 'Đựng nước uống', 'Làm thuyền'], ['Bài đọc nhắc em điều gì?', 'Không vứt rác bừa bãi', 'Không ra biển chơi', 'Không nuôi rùa']],
      ['Vườn rau trên sân thượng', 'Nhà Bi ở giữa phố, không có vườn. Bố gom những thùng xốp cũ, đổ đất rồi đặt lên sân thượng. Hai bố con gieo hạt cải, tưới bằng nước vo gạo. Nửa tháng sau, sân thượng xanh mướt. Bữa cơm có rau sạch, ngôi nhà cũng mát hơn.', ['Hai bố con trồng rau ở đâu?', 'Trên sân thượng', 'Ngoài đồng', 'Trước cổng trường'], ['Họ tưới rau bằng gì?', 'Nước vo gạo', 'Nước mưa', 'Nước ngọt'], ['Vườn rau mang lại lợi ích gì?', 'Có rau sạch, nhà mát hơn', 'Có chỗ đá bóng', 'Có nhiều thùng xốp']],
      ['Người bạn mới', 'Lớp em có bạn mới tên là An-na, từ nước Nga sang. Những ngày đầu, An-na chưa nói được tiếng Việt nên chỉ mỉm cười. Chúng em dạy bạn hát, bạn dạy chúng em gấp búp bê giấy. Chẳng bao lâu, cả lớp đã thân nhau như anh em một nhà.', ['An-na đến từ đâu?', 'Nước Nga', 'Nước Pháp', 'Nước Nhật'], ['Vì sao những ngày đầu An-na chỉ mỉm cười?', 'Vì chưa nói được tiếng Việt', 'Vì bị đau họng', 'Vì không thích lớp'], ['An-na dạy các bạn làm gì?', 'Gấp búp bê giấy', 'Hát', 'Nấu ăn']]]
  };
  const reader = (...ts) => { const d = deck(ts.flatMap(t => RD[t])); let e, i = 9; return () => { if (i >= 5) { e = d(); i = 2; } const [q, a, ...w] = e[i++]; return choice(q, a, w, { col: true, v: `<div class="passage"><b>${e[0]}</b><p>${e[1]}</p></div>`, hint: 'Đọc lại đoạn văn, tìm câu nói đến điều được hỏi.', ex: `Đáp án: <b>${a}</b>` }); }; };

  /* ---------- Bài học ---------- */
  const les = (n, t, g, k) => ({ id: 'tv3-' + (k ? n + k : n), n, t, k: k ? 'Tuần' : undefined, g });
  const eight = (main, tail) => [...Array(8 - tail.length)].map((_, i) => main[i % main.length]).concat(tail);
  const R = [0, 1, 2, 3, 4].map(t => t && reader(t));
  const ct = (n, title, th, ...ks) => { const gs = ks.map(k => k === 'địa lí' ? [place] : k === 'nước ngoài' ? [foreign] : spell(k)); const m = []; for (let i = 0; i < 4; i++) gs.forEach(g => g[i] && m.push(g[i])); return les(n, `${title} · ${ks.map(k => ({ 'địa lí': 'viết hoa tên địa lí', 'nước ngoài': 'viết tên nước ngoài' })[k] || k).join(', ')}`, eight(m, m.length < 3 ? [sent, sent, para, R[th], R[th]] : [sent, R[th], R[th]])); };
  const lt = (n, title, what, th, gs) => { const m = []; for (let i = 0; i < 4; i++) gs.forEach(g => g[i] && m.push(g[i])); return les(n, `${title} · ${what}`, eight(m, [para, R[th]])); };
  const HT = 'chỉ hiện tượng tự nhiên', syn = [syn1, synM];
  const st = (id, name, topic, lessons) => ({ id, name, topic, lessons });
  const mixSpell = Object.keys(SP).map(k => spell(k)[1]).concat(place, foreign), mixSent = [...comp, ...syn, ...kinds(...Object.keys(KC)), ...marks(...Object.keys(MK)), ...phrase(...Object.keys(PH))], RA = reader(1, 2, 3, 4);

  const qs = Object.values(SP).flatMap(B).map(parse).filter(e => e.ok.length < 14);
  T.addCourse({
    id: 'l3tv2', code: 'V', grade: 3, subject: 'Tiếng Việt', name: 'Tiếng Việt lớp 3 – Học kỳ 2',
    note: 'Tên bài và phạm vi kiến thức theo mục lục Tiếng Việt 3 tập hai (bộ Kết nối tri thức). Đoạn đọc và câu hỏi do dự án tự soạn, không thay cho bài đọc trong sách.',
    quick: [
      () => { const [e, a, b] = some(qs, 3); const o = shuffle([e.ok, pick(a.bad), pick(b.bad)]); return { q: 'Từ nào viết đúng?', opts: o, ans: o.indexOf(e.ok) }; },
      () => { const [a, b] = pick(SY), o = shuffle([b, ...some(SY.map(x => x[1]), 2, [b])]); return { q: `Giống nghĩa với “${a}”`, opts: o, ans: o.indexOf(b) }; },
      () => { const e = pick(SS), o = shuffle([e[1], ...some(SS.map(x => x[1]), 2, [e[1]])]); return { q: `${e[0]} …`, opts: o, ans: o.indexOf(e[1]) }; },
      () => { const e = pick(KE), o = ['.', '?', '!']; return { q: `Dấu cuối câu: ${e.s} …`, opts: o, ans: o.indexOf(e.m) }; }],
    stations: [
      st('laocai', 'Lào Cai', 'Những sắc màu thiên nhiên (tuần 19–20)', [ct(1, 'Bầu trời', 1, 'ch/tr', 'at/ac'), lt(2, 'Mưa', 'từ về thiên nhiên; câu cảm, câu khiến', 1, [vocab(HT), kinds('Câu cảm', 'Câu khiến')]), ct(3, 'Cóc kiện Trời', 1, 's/x', 'ăt/ăc'), lt(4, 'Những cái tên đáng yêu', 'từ giống nghĩa; Khi nào?', 1, [syn, phrase('Khi nào?')])]),
      st('hanoi', 'Hà Nội', 'Những sắc màu thiên nhiên (tuần 21–22)', [ct(5, 'Ngày hội rừng xanh', 1, 'địa lí', 'iêu/ươu', 'ăt/ăc'), lt(6, 'Cây gạo', 'so sánh; Ở đâu?', 1, [comp, phrase('Ở đâu?')]), ct(7, 'Mặt trời xanh của tôi', 1, 'r/d/gi', 'in/inh'), lt(8, 'Bầy voi rừng Trường Sơn', 'từ về núi rừng; Ở đâu? Khi nào?', 1, [vocab('chỉ cảnh núi rừng'), phrase('Ở đâu?', 'Khi nào?')])]),
      st('ninhbinh', 'Ninh Bình', 'Bài học từ cuộc sống (tuần 23–24)', [ct(9, 'Lời kêu gọi toàn dân tập thể dục', 2, 'l/n', 'dấu hỏi/dấu ngã'), lt(10, 'Quả hồng của thỏ con', 'từ giống nghĩa; dấu gạch ngang', 2, [syn, marks('dấu gạch ngang')]), ct(11, 'Chuyện bên cửa sổ', 2, 'iu/ưu', 'im/iêm'), lt(12, 'Tay trái và tay phải', 'dấu ngoặc kép; Bằng gì?', 2, [marks('dấu ngoặc kép'), phrase('Bằng gì?')])]),
      st('vinh', 'Vinh', 'Bài học từ cuộc sống (tuần 25–26)', [ct(13, 'Mèo đi câu cá', 2, 's/x', 'v/d'), lt(14, 'Học nghề', 'dấu gạch ngang, dấu ngoặc kép', 2, [marks('dấu gạch ngang', 'dấu ngoặc kép'), [sent]]), ct(15, 'Ngày như thế nào là đẹp?', 2, 'r/d/gi', 'dấu hỏi/dấu ngã'), lt(16, 'A lô, tớ đây', 'từ về giao tiếp; câu kể, câu hỏi', 2, [vocab('chỉ hoạt động giao tiếp'), kinds('Câu kể', 'Câu hỏi')])]),
      st('hue', 'Huế', 'Ôn tập giữa học kỳ 2 (tuần 27)', [les(27, 'Ôn tập chính tả và đọc hiểu', [...mixSpell.slice(0, 10), reader(1, 2)], 'a'), les(27, 'Ôn tập từ và câu', [...comp, ...syn, ...kinds(...Object.keys(KC)), ...marks('dấu gạch ngang', 'dấu ngoặc kép'), ...phrase('Khi nào?', 'Ở đâu?', 'Bằng gì?')], 'b')]),
      st('danang', 'Đà Nẵng', 'Đất nước ngàn năm (tuần 28–29)', [ct(17, 'Đất nước là gì?', 3, 'ch/tr', 'ươc/ươt'), lt(18, 'Núi quê tôi', 'từ giống nghĩa; so sánh', 3, [syn, comp]), ct(19, 'Sông Hương', 3, 'địa lí'), lt(20, 'Tiếng nước mình', 'từ về đất nước; câu cảm, câu khiến', 3, [vocab('gần nghĩa với “đất nước”'), kinds('Câu cảm', 'Câu khiến')])]),
      st('quynhon', 'Quy Nhơn', 'Đất nước ngàn năm (tuần 30–31)', [ct(21, 'Nhà rông', 3, 's/x', 'dấu hỏi/dấu ngã'), lt(22, 'Sự tích ông Đùng, bà Đùng', 'dấu ngoặc kép, dấu gạch ngang', 3, [marks('dấu ngoặc kép', 'dấu gạch ngang'), [sent]]), ct(23, 'Hai Bà Trưng', 3, 'ch/tr', 'ai/ay'), lt(24, 'Cùng Bác qua suối', 'từ về lễ hội; dấu câu', 3, [vocab('chỉ hoạt động trong lễ hội'), marks('dấu ngoặc kép', 'dấu gạch ngang')])]),
      st('nhatrang', 'Nha Trang', 'Trái Đất của chúng mình (tuần 32–34)', [ct(25, 'Ngọn lửa Ô-lim-pích', 4, 'nước ngoài'), lt(26, 'Rô-bốt ở quanh ta', 'dấu hai chấm, dấu phẩy; Để làm gì?', 4, [marks('dấu hai chấm', 'dấu phẩy'), phrase('Để làm gì?')]), ct(27, 'Thư của ông Trái Đất gửi các bạn nhỏ', 4, 'r/d/gi', 'dấu hỏi/dấu ngã'), lt(28, 'Những điều nhỏ tớ làm cho Trái Đất', 'ôn dấu câu, kiểu câu', 4, [marks(...Object.keys(MK)), kinds(...Object.keys(KC))]), ct(29, 'Bác sĩ Y-éc-xanh', 4, 'nước ngoài'), lt(30, 'Một mái nhà chung', 'từ về Trái Đất; ôn kiểu câu', 4, [vocab('chỉ sự vật có trong thiên nhiên trên Trái Đất'), kinds(...Object.keys(KC))])]),
      st('saigon', 'Sài Gòn', 'Ôn tập cuối học kỳ 2 (tuần 35)', [les(35, 'Ôn tập chính tả và đọc hiểu', [...mixSpell, RA, RA, RA], 'a'), les(35, 'Ôn tập từ và câu', [...mixSent, sent, para], 'b')])
    ]
  });
})();
