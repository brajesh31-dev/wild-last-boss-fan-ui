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
  let colors = { Gold: '#b88c44', Violet: '#7a5894', Teal: '#236c6f' };
  function draw() {
    txt('#title-out', q('#title').value);
    txt('#date-out', q('#date').value);
    let p = q('#poster');
    p.style.borderColor = colors[q('#theme').value];
    p.style.aspectRatio = q('#layout').value === 'Portrait' ? '3/4' : '4/3';
    txt('#summary', q('#theme').value.toUpperCase() + ' · ' + q('#layout').value.toUpperCase());
  }
  qa('input,select').forEach((x) => (x.oninput = draw));
  draw();
})();
