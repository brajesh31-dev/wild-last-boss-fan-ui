(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  const data = [
    ['Ivory wing', 'Wing', 5],
    ['Gold wing', 'Wing', 3],
    ['Silver moon', 'Moon', 4],
    ['Amber moon', 'Moon', 2],
    ['Violet star', 'Star', 5],
    ['Teal star', 'Star', 3]
  ];
  let fav = new Set();
  function draw() {
    let f = q('#family').value,
      m = +q('#rating').value,
      r = data.filter(
        (v) =>
          (f === 'All' || v[1] === f) && v[2] >= m && (!q('#favorites').checked || fav.has(v[0]))
      );
    q('#records').replaceChildren(
      ...r.map((v) => {
        let e = el('div', v.join(' · '), 'row'),
          b = btn(fav.has(v[0]) ? 'Unfavorite ' + v[0] : 'Favorite ' + v[0], () => {
            if (fav.has(v[0])) fav.delete(v[0]);
            else fav.add(v[0]);
            draw();
          });
        b.setAttribute('aria-pressed', String(fav.has(v[0])));
        e.append(b);
        return e;
      })
    );
    txt('#summary', r.length + ' MOTIFS');
  }
  qa('input,select').forEach((x) => (x.oninput = draw));
  draw();
})();
