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
  function l(h) {
    let x = [1, 3, 5]
      .map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
    return x[0] * 0.2126 + x[1] * 0.7152 + x[2] * 0.0722;
  }
  function draw() {
    let a = q('#paper').value,
      b = q('#ink').value,
      v = (Math.max(l(a), l(b)) + 0.05) / (Math.min(l(a), l(b)) + 0.05);
    q('#lantern').style.background = a;
    q('#lantern').style.color = b;
    txt('#ratio', v.toFixed(2) + ':1');
    txt('#summary', v >= 4.5 ? 'SAMPLE ≥4.5' : 'SAMPLE <4.5');
  }
  qa('input').forEach((e) => (e.oninput = draw));
  q('#swap').onclick = () => {
    let a = q('#paper').value;
    q('#paper').value = q('#ink').value;
    q('#ink').value = a;
    draw();
  };
  draw();
})();
