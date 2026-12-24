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
  let a = Array(9).fill('');
  const colors = { Violet: '#7a5894', Gold: '#b88c44', Teal: '#236c6f' };
  function draw() {
    q('#grid').replaceChildren(
      ...a.map((v, i) => {
        let b = btn(v || '·', () => {
          if (a[i]) a[i] = '';
          else {
            let c = q('#color').value,
              near = [i - 3, i + 3, ...(i % 3 ? [i - 1] : []), ...(i % 3 < 2 ? [i + 1] : [])];
            if (near.some((j) => a[j] === c)) {
              status('Adjacent color already present');
              return;
            }
            a[i] = c;
          }
          draw();
          q('#grid').children[i].focus();
        });
        b.setAttribute('aria-label', 'Cell ' + (i + 1) + ' ' + (v || 'empty'));
        if (v) {
          b.style.background = colors[v];
          b.style.color = '#fff';
        }
        return b;
      })
    );
    txt('#summary', a.filter(Boolean).length + '/9 LANTERNS');
  }
  q('#clear').onclick = () => {
    a.fill('');
    draw();
  };
  draw();
})();
