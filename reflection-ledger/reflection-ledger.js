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
    let t = q('#search').value.toLowerCase(),
      r = a.filter((v) => v.note.toLowerCase().includes(t));
    q('#journal').replaceChildren(
      ...r.map((v) => {
        let e = el('div', v.date + ' · ' + v.note, 'row');
        e.append(
          btn('Remove ' + v.note, () => {
            a = a.filter((x) => x !== v);
            draw();
          })
        );
        return e;
      })
    );
    txt('#summary', r.length + '/' + a.length + ' ENTRIES');
    q('#export').disabled = !a.length;
  }
  q('#save').onclick = () => {
    let date = q('#date').value,
      note = q('#note').value.trim();
    if (!date || !note) {
      status('Date and note required');
      return;
    }
    a.push({ date, note });
    a.sort((x, y) => x.date.localeCompare(y.date));
    q('#note').value = '';
    draw();
  };
  q('#search').oninput = draw;
  q('#export').onclick = () => download('atlas-reflections.json', a);
  draw();
})();
