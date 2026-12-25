/* Bộ sinh câu hỏi dùng chung cho các môn ngôn ngữ. */
(function () {
  const T = window.T, { ri, pick, shuffle } = T, G = (T.lang = {});
  /* Rút không lặp cho tới khi hết bộ bài */
  G.deck = a => { let d = []; return () => { if (!d.length) d = shuffle(a); return d.pop(); }; };
  G.choice = (p, ans, wrong, o) => { const x = shuffle([ans, ...wrong]); return Object.assign({ type: 'choice', p, opts: x, ans: x.indexOf(ans) }, o); };
  G.some = (a, n, no) => shuffle([...new Set(a)].filter(x => !(no || []).includes(x))).slice(0, n);
  G.slot = '<i class="slot">?</i>';
  G.arrange = (p, tokens, o) => Object.assign({ type: 'arrange', p, tokens, sep: ' ', answers: [tokens.join(o && o.sep != null ? o.sep : ' ')] }, o);
})();
