/* TIẾNG ANH 3 – HỌC KỲ 2. Phạm vi từ, mẫu câu, âm theo Book map và Wordlist của Tiếng Anh 3 tập hai – Global Success.
   Hội thoại và câu ví dụ do dự án tự soạn. */
(function () {
  const T = window.T, { pick, shuffle } = T, { deck, choice, some, slot, arrange } = T.lang;
  const en = s => `<span class="en" lang="en">${s}</span>`, B = s => s.split(';').map(x => x.trim());
  const pic = w => (w[2] && T.emoji() ? `<span class="pic2" role="img" aria-label="${w[1]}">${w[2]}</span>` : '');
  // từ=nghĩa=hình ; d: câu hỏi > đáp đúng > sai > sai ; s: câu để xếp ; f: câu có [đúng|sai|sai] ; ph: âm
  const U = {
    11: ['My family', 'brother=anh trai, em trai; father=bố; mother=mẹ; sister=chị gái, em gái; sure=chắc chắn; eleven=mười một; twelve=mười hai; thirteen=mười ba; fourteen=mười bốn; fifteen=mười lăm; sixteen=mười sáu; seventeen=mười bảy; eighteen=mười tám; nineteen=mười chín; twenty=hai mươi',
      ["Who's this?>It's my brother.>He's eleven.>Yes, he is.", "Who's that?>It's my mother.>She's forty.>I'm fine.", "How old is your sister?>She's twelve.>It's my sister.>He's twelve.", "How old is your brother?>He's fifteen.>She's fifteen.>It's my brother."],
      ["Who's that little girl?", "It's my father.", 'How old is she?', "He's nineteen years old.", 'How old is your brother?', "It's my little sister."],
      ["[Who's|How|What's] that? – It's my father.", 'How [old|many|is] is he?', "My sister is a girl. [She's|He's|It's] eleven.", "[It's|She|Who] my mother."],
      ['Giống “o” trong old', 'old; go; no; cold; home', 'Khác', 'mother; dog; doctor; box']],
    12: ['Jobs', 'cook=đầu bếp=🧑‍🍳; doctor=bác sĩ; driver=tài xế; farmer=nông dân=🧑‍🌾; job=công việc; nurse=y tá; singer=ca sĩ=🧑‍🎤; teacher=giáo viên=🧑‍🏫; worker=công nhân=👷',
      ["What's his job?>He's a farmer.>She's a farmer.>He's my father.", "What's her job?>She's a teacher.>He's a teacher.>She's thirty.", "Is she a nurse?>Yes, she is.>Yes, he is.>She's my mother.", "Is he a cook?>No, he isn't. He's a driver.>No, she isn't.>Yes, she is."],
      ["What's her job?", "He's a doctor.", 'Is she a singer?', "She's a worker.", 'My father is a driver.', "No, he isn't."],
      ["What's [his|he|is] job? – He's a cook.", '[Is|Are|Does] she a teacher?', "She's [a|an|the] nurse.", 'He [is|are|am] a farmer.'],
      ['Kết thúc bằng -er', 'mother; teacher; driver; farmer; singer', 'Kết thúc bằng -or', 'doctor; actor; visitor']],
    13: ['My house', 'bathroom=phòng tắm=🛁; bedroom=phòng ngủ; chair=cái ghế; house=ngôi nhà=🏠; kitchen=phòng bếp; lamp=đèn; living room=phòng khách; table=cái bàn; here=ở đây; there=ở kia; in=bên trong; on=bên trên',
      ["Where's the kitchen?>It's here.>They're here.>It's my kitchen.", "Where's the lamp?>It's on the table.>They're on the table.>Yes, it is.", "Where are the chairs?>They're in the living room.>It's in the living room.>Yes, they are.", "Where's the bathroom?>It's there.>They're there.>It's a bathroom."],
      ["Where's the bedroom?", 'Where are the chairs?', "It's on the table.", "They're in the kitchen.", "The lamp is in the bedroom.", "It's in the living room."],
      ["[Where's|Who's|How] the table? – It's in the kitchen.", 'Where [are|is|am] the lamps?', "The book is [on|she|many] the table.", "Where are the chairs? – [They're|It's|He's] here."],
      ['Viết ou (như house)', 'house; mouse; out; about', 'Viết ow (như brown)', 'brown; down; cow; now']],
    14: ['My bedroom', 'bed=cái giường=🛏️; big=to, lớn; desk=bàn học; door=cửa ra vào=🚪; new=mới; old=cũ; room=căn phòng; small=nhỏ; window=cửa sổ',
      ["Câu nào nói trong phòng có một cái giường?>There's a bed in the room.>There are a bed in the room.>The bed is big.", 'Câu nào nói cái giường nhỏ?>The bed is small.>The bed are small.>The bed is big.', 'Câu nào nói về hai cái bàn học?>There are two desks.>There is a desk.>The desk is new.', 'Câu nào nói các cửa sổ to?>The windows are big.>The windows is big.>The window is small.'],
      ["There's a desk in the room.", 'There are two windows in the room.', 'The door is big.', 'The chairs are old.', 'The bed is new.', 'There are two doors.'],
      ['There [are|is|am] two chairs in the room.', "There['s|'re|'m] a desk in the room.", 'The windows [are|is|am] big.', 'The bed [is|are|am] small.'],
      ['Giống “oo” trong room', 'room; school; food; moon', 'Giống “oo” trong door', 'door; floor']],
    15: ['At the dining table', 'bean=hạt đậu; bread=bánh mì=🍞; chicken=thịt gà=🍗; egg=trứng=🥚; fish=cá=🐟; juice=nước hoa quả=🧃; meat=thịt=🥩; milk=sữa=🥛; rice=cơm=🍚; water=nước',
      ["Would you like some milk?>Yes, please.>Yes, I do.>It's milk.", "Would you like some fish?>No, thanks.>No, I don't.>No, it isn't.", "What would you like to eat?>I'd like some chicken, please.>I'd like some juice, please.>Yes, please.", "What would you like to drink?>I'd like some water, please.>I'd like some rice, please.>No, thanks."],
      ['Would you like some bread?', "I'd like some rice, please.", 'What would you like to eat?', 'What would you like to drink?', "I'd like some juice, please.", 'Would you like some eggs?'],
      ['Would you [like|likes|liking] some meat?', "I'd like [some|a|many] milk, please.", 'What would you like to [drink|eat|read]? – Some juice, please.', 'Would you like some beans? – Yes, [please|I am|it is].'],
      ['Giống “ea” trong bread', 'bread; head; ready', 'Giống “ea” trong meat', 'meat; tea; bean; eat']],
    16: ['My pets', 'bird=con chim=🐦; cat=con mèo=🐱; dog=con chó=🐶; goldfish=cá vàng; parrot=con vẹt=🦜; rabbit=con thỏ=🐰; many=nhiều; some=một vài',
      ["Do you have any cats?>Yes, I do.>Yes, I am.>Yes, it is.", "Do you have any parrots?>No, I don't.>No, it isn't.>No, thanks.", 'How many rabbits do you have?>I have two rabbits.>Yes, I do.>I have two dogs.', 'How many birds do you have?>I have some birds.>I like birds.>It is a bird.'],
      ['Do you have any dogs?', 'How many cats do you have?', 'I have three goldfish.', 'I have many birds.', "No, I don't.", 'I have some rabbits.'],
      ['Do you have [any|a|an] birds?', 'How [many|old|is] dogs do you have?', 'I [have|has|am] two parrots.', 'Do you have any cats? – No, I [don\'t|am not|isn\'t].'],
      ['Giống “o” trong dog', 'dog; box; clock; hot; job', 'Giống “o” trong goldfish', 'goldfish; old; go; no; cold']],
    17: ['Our toys', 'bus=xe buýt=🚌; car=xe ô tô=🚗; kite=cái diều=🪁; plane=máy bay=✈️; ship=tàu thuỷ=🚢; teddy bear=gấu bông=🧸; toy=đồ chơi; train=tàu hoả=🚂; truck=xe tải=🚚',
      ["Câu nào nói về một bạn gái có diều?>She has a kite.>She have a kite.>He has a kite.", "Câu nào nói về một bạn trai có tàu hoả?>He has a train.>He have a train.>They have a train.", "Câu nào nói về nhiều bạn có xe tải?>They have some trucks.>They has some trucks.>She has a truck.", "Câu nào đúng?>They have two planes.>They has two planes.>They have two plane."],
      ['She has a teddy bear.', 'He has a car.', 'They have some toys.', 'They have two ships.', 'Nam has a bus.', 'She has two kites.'],
      ['She [has|have|is] a kite.', 'They [have|has|is] some trains.', 'He [has|have|are] a plane.', 'My friends [have|has|is] a ship.'],
      ['Giống “i” trong kite', 'kite; bike; five; nice; white', 'Giống “oy” trong toy', 'toy; boy; enjoy']],
    18: ['Playing and doing', 'dancing=đang nhảy múa=💃; drawing a picture=đang vẽ tranh; listening to music=đang nghe nhạc=🎧; playing basketball=đang chơi bóng rổ=🏀; reading=đang đọc=📖; singing=đang hát=🎤; watching TV=đang xem TV=📺; writing=đang viết=✍️',
      ["What are you doing?>I'm reading.>I read book.>She's reading.", "What are you doing?>I'm watching TV.>I like TV.>He's watching TV.", 'Câu nào nghĩa là “Tớ đang hát”?>I\'m singing.>I\'m a singer.>I can sing.', 'Câu nào nghĩa là “Bạn đang làm gì thế?”>What are you doing?>What would you like?>How are you?'],
      ['What are you doing?', "I'm listening to music.", "I'm drawing a picture.", "I'm playing basketball.", "I'm watching TV.", "I'm dancing and singing."],
      ["I'm [writing|write|writes].", 'What [are|is|do] you doing?', "I'm listening [to|at|on] music.", "I'm [drawing|draw|draws] a picture."],
      ['Kết thúc bằng âm n (như listen)', 'listen; seven; pen; ten; garden', 'Kết thúc bằng âm ng (như singing)', 'singing; reading; dancing; song; long']],
    19: ['Outdoor activities', 'cycling=đang đạp xe=🚴; flying a kite=đang thả diều=🪁; painting=đang tô vẽ; playing badminton=đang chơi cầu lông=🏸; running=đang chạy=🏃; skating=đang trượt patanh; skipping=đang nhảy dây; walking=đang đi bộ=🚶',
      ["What's he doing?>He's running.>She's running.>I'm running.", "What's she doing?>She's skipping.>He's skipping.>She skip.", "What's your sister doing?>She's cycling.>They're cycling.>He's cycling.", "What's he doing?>He's flying a kite.>He has a kite.>He's a kite."],
      ["What's she doing?", "He's playing badminton.", "She's flying a kite.", "What's he doing?", "He's walking in the park.", "She's painting a picture."],
      ["What's he [doing|do|does]?", "She's [running|run|runs].", "He's [playing|play|plays] badminton.", "[She's|She|Her] skating in the park."],
      ['Bắt đầu bằng pl (như play)', 'play; plane; please; place', 'Bắt đầu bằng fl (như fly)', 'fly; floor; flower; flag']],
    20: ['At the zoo', 'climbing=đang leo trèo; counting=đang đếm; elephant=con voi=🐘; horse=con ngựa=🐴; monkey=con khỉ=🐵; peacock=con công=🦚; swinging=đang đánh đu; tiger=con hổ=🐯',
      ['What can you see?>I can see a tiger.>I can swim.>Yes, I can.', "What's the monkey doing?>It's climbing.>It's a monkey.>He can climb it.", "What's the parrot doing?>It's counting.>It's green.>I can count.", 'What can you see?>I can see an elephant.>I can see a elephant.>I can sing.'],
      ['What can you see?', 'I can see a horse.', "What's the monkey doing?", "The monkey is swinging.", 'I can see two peacocks.', "The parrot is counting."],
      ['What [can|are|is] you see?', 'I can [see|sees|seeing] a peacock.', "What's the tiger [doing|do|does]?", 'I can see [an|a|two] elephant.'],
      ['Giống “a” trong parrot', 'parrot; cat; happy; lamp; black', 'Giống “a” trong dancing', 'dancing; car; father; park']]
  };
  const unit = n => {
    const [title, ws, D, S, F, ph] = U[n], W = B(ws).map(x => x.split('=')), say = t => ({ after: t });
    const d = [1, 2, 3, 4].map(() => deck(W)), dl = deck(W), dd = deck(D), ds = deck(S), df = deck(F), hint = 'Đọc to từ lên và nhớ lại hình ảnh của từ.';
    const e2v = () => { const w = d[0](); return choice(`Từ này nghĩa là gì? <span class="big">${en(w[0])}</span>`, w[1], some(W.map(x => x[1]), 3, [w[1]]), { say: w[0], hint, ex: `${en(w[0])} = <b>${w[1]}</b>` }); };
    const v2e = () => { const w = d[1](); return choice(`Từ tiếng Anh nào có nghĩa là <b>${w[1]}</b>? ${pic(w)}`, en(w[0]), some(W.map(x => x[0]), 3, [w[0]]).map(en), { ...say(w[0]), hint, ex: `<b>${w[1]}</b> = ${en(w[0])}` }); };
    const match = () => { const p = some(W, 4); return { type: 'match', p: 'Nối từ tiếng Anh với nghĩa', pairs: p.map(w => [en(w[0]), w[1]]), hint, ex: p.map(w => `${en(w[0])} = ${w[1]}`).join('; ') }; };
    const spell = () => { let w, g = 0; do w = d[2](); while ((w[0].length > 9 || w[0].includes(' ') || w[0].length < 3) && g++ < 40); return arrange(`Ghép chữ cái thành từ: <b>${w[1]}</b> ${pic(w)}`, w[0].split(''), { sep: '', letters: true, ...say(w[0]), hint: `Từ này bắt đầu bằng chữ <b>${w[0][0]}</b>, có ${w[0].length} chữ cái.`, ex: `${w[1]}: ${en(w[0])}` }); };
    const listen = () => { if (!T.canSpeak('en')) return e2v(); const w = dl(); return choice('Nghe rồi chọn từ đúng', en(w[0]), some(W.map(x => x[0]), 3, [w[0]]).map(en), { say: w[0], auto: true, hint: 'Bấm nút Nghe để nghe lại.', ex: `${en(w[0])} = <b>${w[1]}</b>` }); };
    const talk = () => { const [q, a, ...w] = dd().split('>'), vi = /^Câu/.test(q); return choice(vi ? q : `Chọn câu trả lời đúng <span class="sent">${en(q)}</span>`, en(a), w.map(en), { col: true, ...(vi ? {} : { say: q }), ...say(a), hint: 'Chú ý he (nam), she (nữ), it (vật), they (nhiều) và câu hỏi đang hỏi về điều gì.', ex: vi ? en(a) : `${en(q)} – ${en(a)}` }); };
    const order = () => { const s = ds(), t = s.split(' '); return arrange('Sắp xếp thành câu đúng', t, { en: true, ...say(s), hint: 'Từ viết hoa đứng đầu câu; từ có dấu . hoặc ? đứng cuối câu.', ex: en(s) }); };
    const fill = () => { const m = df().match(/^(.*)\[(.+)\](.*)$/), o = m[2].split('|'); return choice(`Chọn từ còn thiếu <span class="sent">${en(m[1])}${slot}${en(m[3])}</span>`, en(o[0]), o.slice(1).map(en), { row: true, ...say(m[1] + o[0] + m[3]), hint: 'Đọc cả câu với từng từ, chọn từ hợp nhất.', ex: en(m[1] + `<b>${o[0]}</b>` + m[3]) }); };
    const sound = () => { const a = some(B(ph[1]), 3), b = some(B(ph[3]), 3); return { type: 'sort', p: 'Xếp mỗi từ vào đúng nhóm âm, chữ', groups: [ph[0], ph[2]], items: shuffle([...a.map(x => [en(x), 0]), ...b.map(x => [en(x), 1])]), speakItems: true, hint: 'Đọc to từng từ, so với từ mẫu ở mỗi nhóm.', ex: `${ph[0]}: ${a.map(en).join(', ')}<br>${ph[2]}: ${b.map(en).join(', ')}` }; };
    const L = (k, t, g) => ({ id: `en3-${n}${k}`, k: 'Unit', n, t: `${title} · ${t}`, g });
    return { W, all: [e2v, v2e, spell, talk, order, fill, listen, sound], lessons: [L('a', 'Từ vựng', [e2v, v2e, match, listen, spell, v2e, e2v, spell]), L('b', 'Mẫu câu', [talk, order, fill, talk, order, fill, talk, order]), L('c', 'Âm và luyện tập', [sound, listen, talk, spell, order, v2e, fill, match])] };
  };
  const X = Object.fromEntries(Object.keys(U).map(n => [n, unit(+n)]));
  const review = (n, a, b) => ({ id: 'en3-r' + n, k: 'Review', n, t: `Ôn tập Unit ${a}–${b}`, g: [...Array(b - a + 1)].flatMap((_, i) => X[a + i].all) });
  const words = Object.values(X).flatMap(x => x.W).filter(w => w[1].length < 15 && w[0].length < 13);
  const st = (id, name, topic, lessons) => ({ id, name, topic, lessons });
  T.addCourse({
    id: 'l3en2', code: 'E', grade: 3, subject: 'Tiếng Anh', name: 'Tiếng Anh lớp 3 – Học kỳ 2',
    note: 'Phạm vi từ vựng, mẫu câu và âm theo Tiếng Anh 3 tập hai – Global Success, Unit 11–20. Câu hỏi do dự án tự soạn. Phần nghe chỉ hiện khi máy có giọng đọc tiếng Anh.',
    quick: [0, 1].map(k => () => { const w = pick(words), j = 1 - k, a = w[j], o = shuffle([a, ...some(words.map(x => x[j]), 2, [a])]); return { q: k ? `“${w[1]}” tiếng Anh là gì?` : `${en(w[0])} nghĩa là gì?`, opts: o, ans: o.indexOf(a) }; }),
    stations: [
      st('laocai', 'Lào Cai', 'Unit 11: My family', X[11].lessons), st('hanoi', 'Hà Nội', 'Unit 12: Jobs', X[12].lessons), st('ninhbinh', 'Ninh Bình', 'Unit 13: My house', X[13].lessons), st('vinh', 'Vinh', 'Unit 14: My bedroom', X[14].lessons),
      st('hue', 'Huế', 'Unit 15: At the dining table', [...X[15].lessons, review(3, 11, 15)]), st('danang', 'Đà Nẵng', 'Unit 16: My pets', X[16].lessons), st('quynhon', 'Quy Nhơn', 'Unit 17: Our toys', X[17].lessons),
      st('nhatrang', 'Nha Trang', 'Unit 18–19: Playing and doing, Outdoor activities', [...X[18].lessons, ...X[19].lessons]), st('saigon', 'Sài Gòn', 'Unit 20: At the zoo', [...X[20].lessons, review(4, 16, 20)])
    ]
  });
})();
