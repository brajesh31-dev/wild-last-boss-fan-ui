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
  let records = [
    ['Silver crescent', 'Moon', 1],
    ['Lyra note', 'Stars', 2],
    ['Violet lily', 'Garden', 3],
    ['Amber eclipse', 'Moon', 4],
    ['Draco ribbon', 'Stars', 5],
    ['Quiet pond', 'Garden', 6],
    ['Ivory moon', 'Moon', 7],
    ['Cygnus plate', 'Stars', 8]
  ];
  function draw() {
    let qv = q('#query').value.trim().toLowerCase(),
      sec = q('#section').value,
      max = +q('#limit').value;
    let r = records.filter(
      (x) =>
        (sec === 'All' || x[1] === sec) && x[2] <= max && x.join(' ').toLowerCase().includes(qv)
    );
    q('#records').replaceChildren(...r.map((x) => el('div', x.join(' · '), 'card')));
    txt('#summary', r.length + ' FOLIOS');
  }
  qa('input,select').forEach((x) => (x.oninput = draw));
  draw();
})();
