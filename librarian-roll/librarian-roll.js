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
  let a = ['Aster', 'Mira', 'Dina', 'Iris', 'Lune'].map((n) => ({ n, s: 'Absent' }));
  let states = ['Absent', 'Present', 'Late'];
  function draw() {
    q('#roster').replaceChildren(
      ...a.map((x) => {
        let b = btn(x.n + ' · ' + x.s, () => {
          x.s = states[(states.indexOf(x.s) + 1) % 3];
          draw();
          q('#roster').children[a.indexOf(x)].focus();
        });
        b.setAttribute('aria-label', x.n + ' ' + x.s);
        return b;
      })
    );
    txt(
      '#summary',
      a.filter((x) => x.s === 'Present').length +
        ' PRESENT · ' +
        a.filter((x) => x.s === 'Late').length +
        ' LATE'
    );
  }
  q('#reset').onclick = () => {
    a.forEach((x) => (x.s = 'Absent'));
    draw();
  };
  q('#export').onclick = () => download('librarian-roll.json', a);
  draw();
})();
