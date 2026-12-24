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
  const n = [
    'New',
    'Waxing crescent',
    'First quarter',
    'Waxing gibbous',
    'Full',
    'Waning gibbous',
    'Last quarter',
    'Waning crescent'
  ];
  function draw() {
    let i = +q('#step').value,
      r = +q('#scale').value,
      s = q('#phase');
    s.replaceChildren(
      sv('circle', {
        cx: 120,
        cy: 120,
        r,
        fill: i === 0 ? '#34264c' : '#e6bb63',
        stroke: '#b88c44',
        'stroke-width': 3
      })
    );
    if (i !== 0 && i !== 4) {
      let d = [0, 0.5, 1, 1.5, 0, -1.5, -1, -0.5][i];
      s.append(
        sv('circle', {
          cx: 120 - r * d,
          cy: 120,
          r: r * 0.98,
          fill: '#34264c',
          'clip-path': 'url(#disc)'
        })
      );
      let defs = sv('defs'),
        clip = sv('clipPath', { id: 'disc' });
      clip.append(sv('circle', { cx: 120, cy: 120, r }));
      defs.append(clip);
      s.prepend(defs);
    }
    txt('#name', n[i]);
    txt('#summary', i + 1 + '/8 SILHOUETTES');
  }
  qa('input').forEach((x) => (x.oninput = draw));
  draw();
})();
