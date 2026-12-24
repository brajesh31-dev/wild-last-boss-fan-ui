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
  const data = [
    ['Lyra', 20, 3],
    ['Amber', 9, 3],
    ['Draco', 9, 12],
    ['Vela', 4, 7]
  ];
  let reverse = false;
  function draw() {
    let k = +q('#sort').value,
      a = data
        .map((v, i) => ({ v, i }))
        .sort((a, b) => {
          let n = k === 0 ? a.v[k].localeCompare(b.v[k]) : a.v[k] - b.v[k];
          return (reverse ? -n : n) || a.i - b.i;
        });
    q('#list').replaceChildren(...a.map((x) => el('div', x.v.join(' · '), 'card')));
    txt('#summary', reverse ? 'DESCENDING' : 'ASCENDING');
  }
  q('#sort').oninput = draw;
  q('#dir').onclick = () => {
    reverse = !reverse;
    draw();
  };
  draw();
})();
