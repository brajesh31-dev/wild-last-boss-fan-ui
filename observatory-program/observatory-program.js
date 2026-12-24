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
  let a = Array(4).fill('');
  function draw() {
    q('#slots').replaceChildren(
      ...a.map((x, i) =>
        el('div', '18:' + String(i * 15).padStart(2, '0') + ' · ' + (x || 'Open'), 'row')
      )
    );
    txt('#summary', a.filter(Boolean).length + '/4 SLOTS');
  }
  q('#add').onclick = () => {
    let s = +q('#start').value,
      n = +q('#length').value;
    if (!Number.isInteger(n) || n < 1 || s + n > 4 || a.slice(s, s + n).some(Boolean)) {
      status('Slot overlap or invalid length');
      return;
    }
    a.fill(q('#activity').value, s, s + n);
    draw();
  };
  q('#clear').onclick = () => {
    a.fill('');
    draw();
  };
  draw();
})();
