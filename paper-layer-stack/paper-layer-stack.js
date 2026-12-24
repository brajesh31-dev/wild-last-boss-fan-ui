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
  let a = [
      { n: 'Moon', o: 65, c: '#b88c44' },
      { n: 'Wing', o: 65, c: '#7a5894' },
      { n: 'Seal', o: 65, c: '#236c6f' }
    ],
    h = [];
  function save() {
    h.push(a.map((x) => ({ ...x })));
  }
  function draw() {
    q('#collage').replaceChildren(
      ...a.map((x, i) => {
        let p = el('div', x.n, 'layer');
        Object.assign(p.style, {
          background: x.c,
          opacity: x.o / 100,
          left: 10 + i * 15 + '%',
          top: 10 + i * 12 + '%'
        });
        return p;
      })
    );
    q('#layers').replaceChildren(...a.map((x) => el('div', x.n + ' · ' + x.o + '%', 'card')));
    txt('#summary', 'FRONT ' + a.at(-1).n.toUpperCase());
    q('#undo').disabled = !h.length;
  }
  q('#apply').onclick = () => {
    save();
    a.find((x) => x.n === q('#layer').value).o = +q('#opacity').value;
    draw();
  };
  q('#front').onclick = () => {
    save();
    let n = q('#layer').value;
    a.push(
      a.splice(
        a.findIndex((x) => x.n === n),
        1
      )[0]
    );
    draw();
  };
  q('#undo').onclick = () => {
    a = h.pop();
    draw();
  };
  draw();
})();
