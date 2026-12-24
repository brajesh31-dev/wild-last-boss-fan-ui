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
  let a = ['#b88c44', '#7a5894', '#236c6f', '#f8efda'];
  function draw() {
    let mirror = q('#pattern').value === 'Mirror';
    q('#mosaic').replaceChildren(
      ...Array.from({ length: 16 }, (_, i) => {
        let x = i % 4,
          y = Math.floor(i / 4),
          j = (mirror ? Math.min(3 - y, y) : y % 2) * 2 + (mirror ? Math.min(3 - x, x) : x % 2),
          e = el('div', '✦', 'tile');
        e.style.background = a[j];
        e.dataset.master = j;
        return e;
      })
    );
    txt('#summary', q('#pattern').value.toUpperCase() + ' · 16 TILES');
  }
  q('#paint').onclick = () => {
    a[+q('#master').value] = q('#ink').value;
    draw();
  };
  q('#pattern').oninput = draw;
  draw();
})();
