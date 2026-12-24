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
  function draw() {
    let r = +q('#rows').value,
      c = +q('#cols').value,
      w = +q('#frame').value,
      s = q('#lattice');
    s.replaceChildren(
      sv('rect', {
        x: 10,
        y: 10,
        width: 280,
        height: 200,
        fill: '#f8efda',
        stroke: '#7a5894',
        'stroke-width': w
      })
    );
    for (let i = 1; i < r; i++)
      s.append(
        sv('line', {
          x1: 10,
          x2: 290,
          y1: 10 + (i * 200) / r,
          y2: 10 + (i * 200) / r,
          stroke: '#7a5894',
          'stroke-width': w
        })
      );
    for (let i = 1; i < c; i++)
      s.append(
        sv('line', {
          x1: 10 + (i * 280) / c,
          x2: 10 + (i * 280) / c,
          y1: 10,
          y2: 210,
          stroke: '#7a5894',
          'stroke-width': w
        })
      );
    txt('#summary', r * c + ' PANES');
  }
  qa('input').forEach((e) => (e.oninput = draw));
  draw();
})();
