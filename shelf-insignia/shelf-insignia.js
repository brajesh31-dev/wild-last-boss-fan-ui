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
    let n = +q('#count').value,
      start = +q('#start').value,
      p = q('#prefix').value.trim();
    if (!Number.isInteger(start) || start < 1 || start > 99 || !p || start + n - 1 > 99) {
      q('#labels').replaceChildren();
      txt('#summary', 'INVALID LABEL RANGE');
      return;
    }
    q('#labels').replaceChildren(
      ...Array.from({ length: n }, (_, i) =>
        el('div', p + '-' + String(start + i).padStart(2, '0'), 'label')
      )
    );
    txt('#summary', n + ' LABELS');
  }
  qa('input').forEach((x) => (x.oninput = draw));
  draw();
})();
