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
  let a = [];
  function draw() {
    q('#notices').style.gap = q('#layout').value === 'Compact' ? '5px' : '18px';
    q('#notices').replaceChildren(
      ...a.map((v) => {
        let c = el('article', '', 'card');
        c.append(
          el('h3', v.title),
          el('p', v.body),
          btn('Remove ' + v.title, () => {
            a = a.filter((x) => x !== v);
            draw();
          })
        );
        return c;
      })
    );
    txt('#summary', a.length + '/3 NOTES');
  }
  q('#add').onclick = () => {
    let title = q('#headline').value.trim(),
      body = q('#body').value.trim();
    if (!title || !body || a.length === 3) {
      status('Fill fields or remove a note');
      return;
    }
    a.push({ title, body });
    draw();
  };
  q('#layout').oninput = draw;
  draw();
})();
