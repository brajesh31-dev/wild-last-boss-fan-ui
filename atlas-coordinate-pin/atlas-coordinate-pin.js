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
    let x = +q('#x').value,
      y = +q('#y').value,
      s = q('#grid-svg');
    s.replaceChildren();
    for (let i = 0; i <= 10; i++) {
      s.append(
        sv('line', { x1: 10 + i * 20, x2: 10 + i * 20, y1: 10, y2: 210, stroke: '#b88c44' }),
        sv('line', { x1: 10, x2: 210, y1: 10 + i * 20, y2: 10 + i * 20, stroke: '#b88c44' })
      );
    }
    s.append(sv('circle', { cx: 10 + x * 20, cy: 10 + y * 20, r: 8, fill: '#7a5894' }));
    txt('#summary', '(' + x + ', ' + y + ')');
  }
  qa('input').forEach((e) => (e.oninput = draw));
  q('#mirror').onclick = () => {
    q('#x').value = 10 - +q('#x').value;
    draw();
  };
  draw();
})();
