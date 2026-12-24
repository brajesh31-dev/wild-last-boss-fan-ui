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
  const keys = ['a', 'b', 'c'],
    names = ['Short atlas', 'Journal', 'Manor folio'];
  function draw() {
    let n = 0;
    q('#progress').replaceChildren(
      ...keys.map((k, i) => {
        let a = q('#' + k),
          v = +a.value;
        n += v;
        let d = el('div', names[i] + ' · ' + v + '/' + a.max, 'card');
        let p = el('progress');
        p.max = +a.max;
        p.value = v;
        d.append(p);
        return d;
      })
    );
    q('#meter').value = n;
    txt('#summary', n + '/100 PAGES');
  }
  qa('input').forEach((e) => (e.oninput = draw));
  draw();
})();
