(() => {
  const chapters = [
      [
        'constellation-curator',
        'Constellation Curator',
        'Celestial Archive',
        'Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.',
        'constellation-curator.webp',
        'Celestial Archive'
      ],
      [
        'celestial-folio-index',
        'Celestial Folio Index',
        'Archive Desk',
        'Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.',
        'celestial-folio-index.webp',
        'Archive Desk'
      ],
      [
        'folio-sorter',
        'Folio Sorter',
        'Archive Desk',
        'Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.',
        'folio-sorter.webp',
        'Archive Desk'
      ],
      [
        'constellation-tags',
        'Constellation Tags',
        'Archive Desk',
        'Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.',
        'constellation-tags.webp',
        'Archive Desk'
      ],
      [
        'manor-lending',
        'Manor Lending',
        'Archive Desk',
        'Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger.',
        'manor-lending.webp',
        'Archive Desk'
      ],
      [
        'atlas-bookmarks',
        'Atlas Bookmarks',
        'Archive Desk',
        'Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically.',
        'atlas-bookmarks.webp',
        'Archive Desk'
      ],
      [
        'shelf-insignia',
        'Shelf Insignia',
        'Archive Desk',
        'Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding.',
        'shelf-insignia.webp',
        'Archive Desk'
      ],
      [
        'observatory-program',
        'Observatory Program',
        'Night Garden',
        'Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.',
        'observatory-program.webp',
        'Night Garden'
      ],
      [
        'lantern-contrast',
        'Lantern Contrast',
        'Night Garden',
        'Compare two decorative lantern colors using relative luminance and show a contrast ratio preview.',
        'lantern-contrast.webp',
        'Night Garden'
      ],
      [
        'lantern-garden-grid',
        'Lantern Garden Grid',
        'Night Garden',
        'Arrange lantern markers on a decorative 3\u00d73 grid with a no-adjacent-identical-color rule and clear/remove interaction.',
        'lantern-garden-grid.webp',
        'Night Garden'
      ],
      [
        'origami-star',
        'Origami Star',
        'Night Garden',
        'Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls.',
        'origami-star.webp',
        'Night Garden'
      ],
      [
        'star-tile-repeat',
        'Star Tile Repeat',
        'Night Garden',
        'Paint four master tile colors and mirror the pattern over a 4\u00d74 decorative mosaic with an alternate rotation mode.',
        'star-tile-repeat.webp',
        'Night Garden'
      ],
      [
        'celestial-tea-tray',
        'Celestial Tea Tray',
        'Night Garden',
        'Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota.',
        'celestial-tea-tray.webp',
        'Night Garden'
      ],
      [
        'reading-weight',
        'Reading Weight',
        'Study Hall',
        'Track three fictional readings by completed pages and calculate a weighted total rather than average percentages.',
        'reading-weight.webp',
        'Study Hall'
      ],
      [
        'librarian-roll',
        'Librarian Roll',
        'Study Hall',
        'Toggle imaginary librarians through present/late/absent states and compute separate counts.',
        'librarian-roll.webp',
        'Study Hall'
      ],
      [
        'desk-constellation',
        'Desk Constellation',
        'Study Hall',
        'Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.',
        'desk-constellation.webp',
        'Study Hall'
      ],
      [
        'notice-atelier',
        'Notice Atelier',
        'Study Hall',
        'Compose three fictional noticeboard cards and set compact or roomy spacing for preview.',
        'notice-atelier.webp',
        'Study Hall'
      ],
      [
        'craft-reserve',
        'Craft Reserve',
        'Study Hall',
        'Track fictional paper crafting stock and reservation counts separately, respecting available quantity.',
        'craft-reserve.webp',
        'Study Hall'
      ],
      [
        'reflection-ledger',
        'Reflection Ledger',
        'Study Hall',
        'Save dated fictional reflections, filter independently and export the full chronological list.',
        'reflection-ledger.webp',
        'Study Hall'
      ],
      [
        'moon-calligraphy',
        'Moon Calligraphy',
        'Paper Atelier',
        'Compose plain-text calligraphy with writing mode, paper tone and a bounded font size.',
        'moon-calligraphy.webp',
        'Paper Atelier'
      ],
      [
        'ink-mixture',
        'Ink Mixture',
        'Paper Atelier',
        'Interpolate between two decorative RGB ink colors with variable blend ratio.',
        'ink-mixture.webp',
        'Paper Atelier'
      ],
      [
        'paper-layer-stack',
        'Paper Layer Stack',
        'Paper Atelier',
        'Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits.',
        'paper-layer-stack.webp',
        'Paper Atelier'
      ],
      [
        'star-memory',
        'Star Memory',
        'Paper Atelier',
        'Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection.',
        'star-memory.webp',
        'Paper Atelier'
      ],
      [
        'screen-lattice',
        'Screen Lattice',
        'Paper Atelier',
        'Design a decorative paper window lattice with horizontal and vertical divisions and frame width.',
        'screen-lattice.webp',
        'Paper Atelier'
      ],
      [
        'atlas-exhibit-poster',
        'Atlas Exhibit Poster',
        'Paper Atelier',
        'Compose an original event poster with typography, accent and aspect settings, without publishing anything.',
        'atlas-exhibit-poster.webp',
        'Paper Atelier'
      ],
      [
        'moon-phase-dial',
        'Moon Phase Dial',
        'Celestial Studio',
        'Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting.',
        'moon-phase-dial.webp',
        'Celestial Studio'
      ],
      [
        'armillary-alignment',
        'Armillary Alignment',
        'Celestial Studio',
        'Rotate three decorative rings to match their target angle offsets and show alignment tolerance.',
        'armillary-alignment.webp',
        'Celestial Studio'
      ],
      [
        'atlas-coordinate-pin',
        'Atlas Coordinate Pin',
        'Celestial Studio',
        'Place a decorative coordinate marker on a bounded paper grid and mirror its x position.',
        'atlas-coordinate-pin.webp',
        'Celestial Studio'
      ],
      [
        'atlas-itinerary',
        'Atlas Itinerary',
        'Celestial Studio',
        'Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes.',
        'atlas-itinerary.webp',
        'Celestial Studio'
      ],
      [
        'star-catalogue',
        'Star Catalogue',
        'Celestial Studio',
        'Filter fictional star motif cards by icon family and rating, with a favorite-only toggle.',
        'star-catalogue.webp',
        'Celestial Studio'
      ],
      [
        'night-garden-gradient',
        'Night Garden Gradient',
        'Celestial Studio',
        'Preview a three-stop decorative gradient using personal colors, angle and movable midpoint.',
        'night-garden-gradient.webp',
        'Celestial Studio'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try panel';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
