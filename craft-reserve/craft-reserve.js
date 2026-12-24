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
  const names = ['Paper', 'Ribbon', 'Stamps'],
    max = [12, 6, 4];
  let a = [0, 0, 0];
  function draw() {
    q('#stocks').replaceChildren(
      ...names.map((n, i) =>
        el('div', n + ' · ' + a[i] + ' reserved · ' + (max[i] - a[i]) + ' available', 'card')
      )
    );
    txt('#summary', a.reduce((x, y) => x + y, 0) + ' RESERVED');
  }
  function change(sign) {
    let i = names.indexOf(q('#stock').value),
      n = +q('#qty').value,
      k = a[i] + n * sign;
    if (!Number.isInteger(n) || n < 1 || n > 12 || k < 0 || k > max[i]) {
      status('Quantity exceeds available or reserved stock');
      return;
    }
    a[i] = k;
    draw();
  }
  q('#reserve').onclick = () => change(1);
  q('#release').onclick = () => change(-1);
  draw();
})();
