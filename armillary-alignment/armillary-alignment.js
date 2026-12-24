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
  const keys = ['a', 'b', 'c'],
    targets = [45, 120, 270],
    cols = ['#b88c44', '#7a5894', '#236c6f'];
  function draw() {
    let s = q('#rings');
    s.replaceChildren(
      ...keys.map((k, i) =>
        sv('ellipse', {
          cx: 120,
          cy: 120,
          rx: 100 - i * 9,
          ry: 42 + i * 8,
          transform: 'rotate(' + q('#' + k).value + ' 120 120)',
          fill: 'none',
          stroke: cols[i],
          'stroke-width': 4
        })
      )
    );
    txt('#summary', keys.map((k) => q('#' + k).value + '°').join(' / '));
  }
  qa('input').forEach((x) => (x.oninput = draw));
  q('#check').onclick = () => {
    let good = keys.filter((k, i) => Math.abs(+q('#' + k).value - targets[i]) <= 5).length;
    status(good + '/3 rings within ±5° — targets 45°, 120°, 270°');
  };
  draw();
})();
