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
  const tags = ['Moon', 'Comet', 'Garden', 'Window', 'Lyra', 'Dawn'];
  let chosen = new Set();
  function draw() {
    q('#tags').replaceChildren(
      ...tags.map((n) => {
        let b = btn(n, () => {
          if (chosen.has(n)) chosen.delete(n);
          else if (chosen.size === 3) {
            status('Maximum three tags');
            return;
          } else chosen.add(n);
          draw();
          q('#tags').children[tags.indexOf(n)].focus();
        });
        b.setAttribute('aria-pressed', String(chosen.has(n)));
        return b;
      })
    );
    txt('#picked', [...chosen].join(' · ') || 'No ribbons');
    txt('#summary', chosen.size + '/3 TAGS');
    q('#save').disabled = !chosen.size;
  }
  q('#clear').onclick = () => {
    chosen.clear();
    draw();
  };
  q('#save').onclick = () => download('constellation-tags.json', [...chosen]);
  draw();
})();
