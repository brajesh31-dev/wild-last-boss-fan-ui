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
  const times = { 'Moon desk': 15, 'Wing gallery': 20, 'Tea nook': 10, 'Star prints': 25 };
  let a = [];
  function draw() {
    let sum = 0;
    q('#route').replaceChildren(
      ...a.map((n) => {
        sum += times[n];
        return el('div', n + ' · ' + times[n] + ' min · cumulative ' + sum, 'row');
      })
    );
    txt('#total', sum + ' minutes');
    txt('#summary', a.length + '/4 STATIONS');
    q('#undo').disabled = !a.length;
  }
  q('#add').onclick = () => {
    let n = q('#stop').value;
    if (a.includes(n)) {
      status('Station already in itinerary');
      return;
    }
    a.push(n);
    draw();
  };
  q('#undo').onclick = () => {
    a.pop();
    draw();
  };
  draw();
})();
