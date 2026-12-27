'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = 'a25569d5b9732269696ee6b47e25d4682cb8be23';
// Exact baseline runner SHA256 04a503d0b1871d2009230f76c5212600d9c25b501fc3fdd28b6fbced202aa084.
// Reviewed successor changes only acceptDownloads and the shared helper to
// capture local synthetic Blob data instead of an actual download.
const TESTS_SHA256 = 'af90c2f5d769e493dbb8750d71e7a7a92d076a59fec2032bb2ddd699540b4849';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/wild-last-boss-fan-ui';
const HELD = ["constellation-curator", "librarian-roll"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.BOSS_SOURCE
  ? path.resolve(process.env.BOSS_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.BOSS_AUDIT
  ? path.resolve(process.env.BOSS_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

const TEST_MODULE_SHA256 = Object.freeze({
  "constellation-curator": "590605fc480eafa7340b40e75b91b04257fcc66f19388595014e0a54f888793b",
  "celestial-folio-index": "784ce081de82a2875781627573421ff85cf66924d310f49301ee3523cb0f8fbd",
  "folio-sorter": "708204d79208796eae24b32e4a21179d2045b908a4f7541babe63b61a3565648",
  "constellation-tags": "c9a43fadcf9e179f985d1517b7b2211c60a751a3503b4c9e055d27e4723eefe2",
  "manor-lending": "cb6de990e0a46d32b4ef63378f6070686735c380f77e09f2d30958316827d1f2",
  "atlas-bookmarks": "a6a737fbe3cf0c1ceb0c9f0cafb575f4871895b7471aec627008e717b466bef3",
  "shelf-insignia": "287ec5852f6fa7ef9b5c67a34d292b406ea4b4c26884118d4a59a3dad9a998c3",
  "observatory-program": "cb86dfb9631064f83163a44d2cec5ab89836d54374c270bc612ed5fd37315413",
  "lantern-contrast": "af733dad5dbccb5a1e43679addacd62e2da352e42be6098cc69e3b5df8dfbf5f",
  "lantern-garden-grid": "bbffa32f79d09bed5053078d1028b0472e695dba1fdb8791de415c137c498407",
  "origami-star": "f376836bfe36eb2187ea0c122c1b6c390b3b8e64b5ca4e5f6ebf4d7b715791f7",
  "star-tile-repeat": "e9a03a26886c5d2f512fddd39c85f148131a7574a5467ced09ec1f793427cd35",
  "celestial-tea-tray": "b789bd47e6a59443414684165e0ba5433022dc444ee6195671ebec7b8ebc64a4",
  "reading-weight": "f381d09f61d15a07b335404c768a43437531df120ac4a9ff6b727024b923db07",
  "librarian-roll": "887d556928676c4df28a53bd4a30675514a0c6c63b15552f46397fb99c1fa8e5",
  "desk-constellation": "c0b8ec3f1e3720c597099d81bb81e1f581e316e8cb7d724a04052a5b36cfa979",
  "notice-atelier": "7865d356f56f38f405420eac11424033e265405fbe6e78e25cdbbc4032ff620b",
  "craft-reserve": "ab7c6400ccbca12a64452ac081c89f1bf6abd5aefef670c379fcc3469b9baad7",
  "reflection-ledger": "64b426c85c1d822f53d8d4ca2005acb6b892a6586db9127dfb5bcfbab3cfa98f",
  "moon-calligraphy": "6aaf20c7cf2a50e3da5135ecb0b96f5562f3b618f2ec72d9c5a2109499d4d265",
  "ink-mixture": "cdb3ae89f24bace7e58b16022f7e0615e606bc18ede7dac3321c1f5cb53b339f",
  "paper-layer-stack": "230c655b90969d2c8871a5e033ca30d767307002601de4e7da76ec2e90df88fe",
  "star-memory": "22a15ea135f6f8b643a4e78de853a774d5f187b8588aaca696c690d11963bd36",
  "screen-lattice": "b6be77804c9202929b9986aae85638155840a2c0f9b126f15bab7cc02f2ffeaa",
  "atlas-exhibit-poster": "8af6955b4633749a1d39e0aa2cc9b42cf08778c58b2c1c01a72ad71b251452ac",
  "moon-phase-dial": "1689a5ea40a6a93b4614d0b1426aa8c8d2064e6b0d2f89db53ca64f251a91946",
  "armillary-alignment": "4e7aa23048f430bfdf390fe8c61bf87fadab7bfd2683d79cac194cc0a6b9dba8",
  "atlas-coordinate-pin": "2fd5c175224584b174cbec01d1c7b3b5dfe54ee9223320e89a1e368ca8e9eccd",
  "atlas-itinerary": "e1db45ab1de35a1465c5daf239f9a2a737a3bfb60f07cfdafbafc6cc4f030252",
  "star-catalogue": "cd36aa376bc5d1bc2edfa7a9b8e1890061aa7976fdf81df173d7b032387b8ea8",
  "night-garden-gradient": "d617e3e9eae9a7cbf063174fee0d5f6e767d11d33918882371c7148167261d37"
});
const DESK_TEST = async(page,downloadFile)=>{
await page.locator('#assign').click();await page.locator('#scholar').selectOption('Cai');await page.locator('#assign').click();assert.match(await page.locator('#status').textContent(),/occupied/);await page.locator('#desk').selectOption('1');await page.locator('#assign').click();await page.locator('#scholar').selectOption('Ada');await page.locator('#desk').selectOption('2');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'2/4 SEATED');assert.match(await page.locator('#desk-grid .card').first().textContent(),/Empty/);
};
const EXPORT_TESTS = new Set(['constellation-tags','night-garden-gradient','reflection-ledger']);
function extractTests(catalog) {
  // Check the original shared runner and every original per-control module
  // against the verified baseline. Never execute the shared auto-run footer,
  // a held test body, or dynamically evaluated source.
  assert.equal(sha256(regularFile(path.join(root,'tools/test-components.cjs'))),TESTS_SHA256,
    'Original shared component runner changed; review against baseline');
  assert.deepEqual(sorted(Object.keys(TEST_MODULE_SHA256)),sorted(catalog.components.map(c=>c.slug)));
  const tests=new Map();
  for(const c of catalog.components){
    assert.equal(c.browserTest,'test.cjs');
    const modulePath=path.join(root,c.slug,c.browserTest);
    assert.equal(sha256(regularFile(modulePath)),TEST_MODULE_SHA256[c.slug],
      'Original native test module hash mismatch: '+c.slug);
    if(HELD.includes(c.slug)) continue;
    // These existing CommonJS files export native browser assertions. Require
    // the exact hash-checked module directly, preserving all original actions.
    const t=require(modulePath);
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(t.name,c.slug);
    assert.equal(typeof t.run,'function');
    if(c.slug==='desk-constellation'){
      // Two host-owned scholar choices become neutral sample labels;
      // all original occupied/reassignment/count assertions remain exact.
      let index=0;
      const expected=t.run.toString().replace(/#scholar'\)\.selectOption\('[^']+'\)/g,()=>{
        const names=['Cai','Ada'];
        assert.ok(index<names.length);
        return "#scholar').selectOption('"+names[index++]+"')";
      });
      assert.equal(index,2);
      assert.equal(DESK_TEST.toString(),expected);
      tests.set(c.slug,DESK_TEST);
    } else {
      assert.equal(/downloadFile\s*\(/.test(t.run.toString()),EXPORT_TESTS.has(c.slug),'Unexpected export scenario: '+c.slug);
      tests.set(c.slug,t.run);
    }
  }
  assert.equal(tests.size,29);
  assert.deepEqual([...tests.keys()],catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  return tests;
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing host-owned native input values (including
  // roster test options needed by the exact original test module); these are
  // fixture data only, absent from installed archive allowlists. Remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  // Private host-owned scholar options use neutral sample data only.
  if(slug==='desk-constellation'){
    const target=/(<select id="scholar">)([\s\S]*?)(<\/select>)/g;
    assert.equal((html.match(target)||[]).length,1);
    html=html.replace(target,(_,start,options,end)=>{
      let index=0;
      const names=['Ada','Bea','Cai','Dee'];
      const rewritten=options.replace(/<option>[^<]+<\/option>/g,()=>{
        assert.ok(index<names.length);
        return '<option>'+names[index++]+'</option>';
      });
      assert.equal(index,names.length);
      return start+rewritten+end;
    });
  }
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), rootManifest = readJSON(path.join(root, 'package.json'));
  assert.equal(rootManifest.name, '@'+SCOPE+'/wild-last-boss-fan-ui');
  const catalog = {components:rootManifest.files.filter(slug=>safeSlug(slug) && fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const c=readJSON(path.join(root,slug,'component.json'));
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(c.id,slug);
    assert.equal(p.name,'@'+SCOPE+'/wild-last-boss-'+slug);
    return {slug,entry:c.entrypoint,script:c.script,style:c.stylesheet,browserTest:c.scenario};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.2.0');
  assert.equal(audit.umbrellaBaseName, 'wild-last-boss-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 31);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,29);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style, c.slug + '/types/component.d.ts'];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'wild-last-boss-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-boss-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.ok(src.endsWith('/types/component.d.ts'), 'Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.BOSS_MODE, archiveRoot = process.env.BOSS_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set BOSS_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set BOSS_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'boss-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        page.on('download',()=>errors.push('Unexpected filesystem download'));
        // Capture only the three reviewed synthetic export scenarios. No real
        // Blob URLs are allocated, no anchor navigation or file download occurs.
        await page.addInitScript(({allowed})=>{
          const blobs=new Map(), captures=[];
          let sequence=0;
          URL.createObjectURL=blob=>{
            if(!allowed || !(blob instanceof Blob) || blob.size>65536 ||
               !['application/json','text/css','text/plain'].includes(blob.type))
              throw new Error('Unreviewed or oversized Blob export');
            const url='blob:'+location.origin+'/installed-in-memory-'+(++sequence);
            blobs.set(url,blob);
            return url;
          };
          URL.revokeObjectURL=url=>blobs.delete(url);
          HTMLAnchorElement.prototype.click=function(){
            if(!allowed || !this.hasAttribute('download') || !blobs.has(this.href))
              throw new Error('Blocked anchor action');
            const blob=blobs.get(this.href);
            captures.push({filename:this.download,text:blob.text()});
          };
          Object.defineProperty(globalThis,'__installedCaptureCount',{value:()=>captures.length});
          Object.defineProperty(globalThis,'__installedConsumeCapture',{value:async()=>{
            const item=captures.shift();
            return item?{filename:item.filename,text:await item.text}:null;
          }});
        },{allowed:EXPORT_TESTS.has(entry.slug)});
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            assert.ok(EXPORT_TESTS.has(entry.slug),'Export outside reviewed scenarios');
            assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),0);
            await page.getByRole('button',{name:button}).click();
            assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),1);
            const capture=await page.evaluate(()=>globalThis.__installedConsumeCapture());
            assert.ok(capture,'Actual in-memory Blob payload missing');
            assert.equal(capture.filename,filename);
            assert.equal(typeof capture.text,'string');
            return capture.text;
          };
          await run(page,downloadFile);
          assert.equal(await page.evaluate(()=>globalThis.__installedCaptureCount()),0,'Unexpected unused Blob capture');
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*3,'exact installed JS/CSS/type byte matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

