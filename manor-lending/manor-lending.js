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
  const max = [2, 1, 3],
    names = ['Moon catalogue', 'Lyra atlas', 'Garden journal'];
  let a = [...max],
    l = [];
  function draw() {
    q('#stock').replaceChildren(
      ...names.map((n, i) => el('div', n + ' · ' + a[i] + '/' + max[i] + ' copies', 'card'))
    );
    txt('#ledger', l.join(' · ') || 'No transactions');
    txt('#summary', a.reduce((x, y) => x + y, 0) + ' AVAILABLE');
  }
  q('#lend').onclick = () => {
    let i = names.indexOf(q('#folio').value);
    if (!a[i]) {
      status('No copy available');
      return;
    }
    a[i]--;
    l.push('Lent ' + names[i]);
    draw();
  };
  q('#back').onclick = () => {
    let i = names.indexOf(q('#folio').value);
    if (a[i] === max[i]) {
      status('No borrowed copy');
      return;
    }
    a[i]++;
    l.push('Returned ' + names[i]);
    draw();
  };
  draw();
})();
