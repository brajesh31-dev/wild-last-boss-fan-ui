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
  const motifs = ['Moon', 'Wing', 'Seal', 'Star', 'Wing', 'Moon', 'Star', 'Seal'];
  let matched = new Set(),
    open = [],
    moves = 0;
  function draw() {
    q('#cards').replaceChildren(
      ...motifs.map((n, i) => {
        let shown = matched.has(i) || open.includes(i),
          b = btn(shown ? n : '?', () => {
            if (open.length === 2) open = [];
            if (matched.has(i) || open.includes(i)) return;
            open.push(i);
            if (open.length === 2) {
              moves++;
              if (motifs[open[0]] === motifs[i]) {
                open.forEach((x) => matched.add(x));
                open = [];
              }
            }
            draw();
            q('#cards').children[i].focus();
          });
        b.setAttribute('aria-label', 'Card ' + (i + 1) + (shown ? ' ' + n : ''));
        b.disabled = matched.has(i);
        return b;
      })
    );
    txt('#summary', matched.size / 2 + '/4 PAIRS · ' + moves + ' MOVES');
  }
  q('#reset').onclick = () => {
    matched.clear();
    open = [];
    moves = 0;
    draw();
  };
  draw();
})();
