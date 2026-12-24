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
  const names = ['Ruphas', 'Dina', 'Aster', 'Mira', 'Iris'],
    stars = ['Lyra', 'Vela', 'Carina', 'Cygnus', 'Draco'],
    xy = [
      [48, 50],
      [248, 48],
      [260, 180],
      [145, 210],
      [60, 165]
    ];
  let a = Array(5).fill(null),
    selected = 0,
    h = [],
    rev = false;
  function snapshot() {
    h.push({ a: [...a], rev });
  }
  function draw() {
    q('#people').replaceChildren(
      ...names.map((n, i) => {
        let b = btn(n, () => {
          selected = i;
          draw();
          q('#people').children[i].focus();
        });
        let p = el('span', '', 'portrait');
        p.style.backgroundPosition = i * 25 + '% center';
        b.prepend(p);
        b.setAttribute('aria-label', 'Select ' + n);
        b.setAttribute('aria-pressed', String(selected === i));
        return b;
      })
    );
    q('#model').replaceChildren(
      ...a.map((v, i) => el('div', names[i] + ' · ' + (v || 'Unassigned'), 'row'))
    );
    let s = q('#map');
    s.replaceChildren();
    let list = (rev ? [...a].reverse() : a).filter(Boolean);
    if (list.length > 1)
      s.append(
        sv('polyline', {
          points: list.map((v) => xy[stars.indexOf(v)].join(',')).join(' '),
          fill: 'none',
          stroke: '#c7a97a',
          'stroke-width': 3
        })
      );
    stars.forEach((n, i) => {
      let [x, y] = xy[i];
      s.append(
        sv('circle', {
          cx: x,
          cy: y,
          r: a.includes(n) ? 11 : 6,
          fill: a.includes(n) ? '#e6bb63' : '#7a5894',
          stroke: '#34264c'
        })
      );
      let t = sv('text', {
        x,
        y: y + 24,
        'text-anchor': 'middle',
        fill: '#faf3df',
        'font-size': 12
      });
      t.textContent = n;
      s.append(t);
    });
    if (a[selected]) q('#star').value = a[selected];
    txt('#summary', a.filter(Boolean).length + '/5 STARS · ' + (rev ? 'REVERSE' : 'FORWARD'));
    q('#undo').disabled = !h.length;
  }
  q('#assign').onclick = () => {
    let n = q('#star').value;
    if (a.some((v, i) => v === n && i !== selected)) {
      status('Star already assigned');
      return;
    }
    snapshot();
    a[selected] = n;
    draw();
    status('Star assigned');
  };
  q('#reverse').onclick = () => {
    snapshot();
    rev = !rev;
    draw();
  };
  q('#undo').onclick = () => {
    let p = h.pop();
    a = p.a;
    rev = p.rev;
    draw();
    status('Prior arrangement restored');
  };
  q('#check').onclick = () =>
    status(a.every(Boolean) ? 'Constellation complete' : 'Assign every archivist a unique star');
  q('#reset').onclick = () => {
    snapshot();
    a.fill(null);
    rev = false;
    draw();
  };
  draw();
})();
