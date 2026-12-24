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
    let n = +q('#points').value,
      r = +q('#inner').value,
      t = +q('#rotate').value;
    let pts = Array.from({ length: n * 2 }, (_, i) => {
      let a = (i * Math.PI) / n + ((t - 90) * Math.PI) / 180,
        v = i % 2 ? r : 100;
      return (120 + v * Math.cos(a)).toFixed(2) + ',' + (120 + v * Math.sin(a)).toFixed(2);
    }).join(' ');
    q('#star-svg').replaceChildren(
      sv('polygon', { points: pts, fill: '#b88c44', stroke: '#34264c', 'stroke-width': 2 })
    );
    txt('#summary', n + ' POINTS · ' + t + '°');
  }
  qa('input').forEach((e) => (e.oninput = draw));
  draw();
})();
