# Contributor testing: scenario-first verification

This guide explains how to write an actual regression for a standalone component rather than asserting that an illustration or a click is present. The examples are drawn from the shipped source. The project's tests are functional integration tests, with additional static, archive and security checks. They do not claim exhaustive branch coverage.

## Test layers and counts

The root tools have distinct responsibilities:
- `verify-contracts.cjs` checks the 31 declared contract files, actual paths and IDs, scenario exports, examples, unique package names and SHA256-distinct art.
- `verify-security.cjs` checks the 32 private production manifests (umbrella plus components), no runtime dependencies, selected risky runtime patterns and locked test dependency integrity.
- `test-components.cjs` discovers each per-component test.cjs through the root package manifest and executes its async run method at three widths: 174 cases.
- `test-gallery.cjs` runs the real searchable gallery and its iframe interaction at those same widths: 3 cases, yielding 96 responsive cases total.
- `test-examples.cjs` opens 31 actual embedding documents at 390 width and checks embedded art and model state.
- `verify-pack.sh` packs and installs 32 illustrated private packages offline.
- `verify-code-release.sh` packs and installs 32 private code-only candidates offline.
- `prepare-code-archives.cjs` prepares and verifies the distinct 32 publishable code-only tarballs without publishing.
- Historically raw browser and embedding checks ran against neutral-staged v0.1.0, distinct from strict candidates.

Each layer catches different defects. A static contract pass cannot prove an interaction operates. A browser pass cannot prove a package includes its required files. An offline package pass cannot prove the registry has a published version. An advisory audit cannot prove an application has no vulnerabilities.

## Set up the browser test environment

The pinned development-only Playwright version is declared in tools/test-runtime/package.json and locked by integrity in package-lock.json. Use:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
```

The browser is a development-only verification tool. The app itself has no npm runtime dependencies. In a restricted environment, if you use an existing compatible browser runtime instead of downloading the locked shell, set PLAYWRIGHT_MODULE and PLAYWRIGHT_BROWSERS_PATH accordingly and record the actual version. The CI gate uses the pinned runtime, not whichever browser is on a local machine.

## Write the smallest real scenario

A component test module exports `{name, run}` with an async run(page, downloadFile) function. The harness navigates to its standalone entrypoint, checks the primary image decode and horizontal overflow, collects page errors, runs the scenario, and produces a screenshot. Write the assertion to observe the state transition, not just button existence.

For example, a meaningful validation test for Observatory Program:
1. Schedule the initial two-slot window at 18:00.
2. Change the start to 18:15 and attempt the overlapping window.
3. Assert that the overlap rejection preserves the initial slots.
4. Set the start to 18:30 and schedule the second two-slot window.
5. Assert that four slots are occupied.
6. Clear the program and verify availability returns.

This covers acceptance, rejection and subsequent valid operation. Clicking both buttons without checking the actual state would not prove the intended validator exists. The per-component [API reference](../observatory-program/API.md) includes the exact executable scenario.

### Native selector caution

Use getByRole/getByLabel where a stable accessible name exists. Static form IDs are defined in component.json. A native select's displayed label can differ from its actual value; use `selectOption({value:'2'})` if an option label could also be interpreted as another value. This distinction was observed during development of a native selection test. Do not treat a failed test selector as a reason to bypass testing; inspect the actual inputValue and model state, then correct the assertion or fix the implementation.

Dynamic buttons may rebuild the model. Use locators that resolve the new elements rather than holding a stale DOM element handle. If a tile name changes from unknown to yes, target the new accessible name after cycling.

### Historical download test and new intercepted payloads

Several demos provide local JSON exports using a Blob URL. The historical test harness's downloadFile helper expected a button accessible name and an output filename. It waits for the actual browser download, checks suggestedFilename and reads the file. Assert the parsed JSON contents, including whether the export is full data or filtered display. For example, Reflection Ledger exports all entries even when its search returns zero visible rows.

New strict tests intercept local Blob payload and filename without creating files. Do not invoke actual downloads. Do not assert that clicking Export is sufficient. It could create the wrong filename, incorrect content or no download at all. The gallery search test similarly opens the real iframe and changes a control inside it rather than counting static cards alone.

## Add a regression after an identified bug

Record what was observed, which workflow failed, and the exact expected behavior. Reproduce in the existing scenario or add the narrowest assertion that fails on the bug. Make the substantive source fix in one genuinely changed file commit, then the scenario change in its own commit. If public control fields change, update contracts and guides separately. Run TEST_ONLY=component-id node tools/test-components.cjs from the umbrella root after configuring the browser runtime.

A passing targeted test is useful evidence, but shared assumptions may still be broken. If you change gallery.js or a general packaging tool, run the full suite, examples and code-only staged checks. If you add an external package dependency, do not bypass the zero-runtime-dependency guard: reconsider architecture and obtain appropriate review.

## Historical neutral staging proof

Historical offline-neutral preparation only; not the new strict verification and never invoke old publisher.

```sh
OUT="$(mktemp -d)"
node tools/prepare-code-archives.cjs "$OUT"
COMPONENT_ROOT="$OUT/staged" GALLERY_ROOT="$OUT/staged" node tools/verify-all.cjs
EXAMPLE_ROOT="$OUT/staged" node tools/test-examples.cjs
```

The original scenario modules from the checkout exercise the staged actual HTML using the candidate root. Neutral SVG art replaces WebP content while the real code runs. This catches broken relative paths or MIME handling in the code-only delivery, not merely source behavior.

## Evidence and claims

Report exact passed counts, source SHA, browser version and any known limitation. Historical documented baseline is 96 responsive cases, 31 embedding cases, 32 illustrated offline installs, 32 private code-only installs, 32 publishable code-only exact archive installs and staged browser/embedding passes. The successful local locked dependency audit is point-in-time. A future release must rerun the gates against its intended version.

Do not claim formal accessibility or security certification from these checks. See Accessibility evaluation and Threat model. If a check cannot be run, identify the specific blocker and avoid reporting it as passed.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Manor Lending

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. Lend Lyra atlas twice, then return once. The second checkout is rejected and all six copies become available again. Return is rejected at full capacity; checkout rejected at zero stock. For the implementation contract refer to the [component API](../manor-lending/API.md) and [standalone example](../manor-lending/example.html).

### Lantern Contrast

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview. Choose white and black, swap, then make both black. The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. Ratio is symmetric under swapping; same color has minimum contrast. For the implementation contract refer to the [component API](../lantern-contrast/API.md) and [standalone example](../lantern-contrast/example.html).

### Celestial Tea Tray

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota. Place Moon in two slots, attempt a third, switch Cloud and place again. Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. Occupied slots release their token; rejected quota consumes no slot. For the implementation contract refer to the [component API](../celestial-tea-tray/API.md) and [standalone example](../celestial-tea-tray/example.html).

### Notice Atelier

Compose three fictional noticeboard cards and set compact or roomy spacing for preview. Pin initial note then Quiet archive, switch Roomy and remove latter. Spacing becomes 18 pixels; note count drops from two to one. At three notes or empty fields, addition rejects without changing card list. For the implementation contract refer to the [component API](../notice-atelier/API.md) and [standalone example](../notice-atelier/example.html).

### Ink Mixture

Interpolate between two decorative RGB ink colors with variable blend ratio. Choose black and white and blend 25%, then 100%. Hex output is #404040, then #ffffff. Endpoints equal their chosen color; fractional channels round to integers. For the implementation contract refer to the [component API](../ink-mixture/API.md) and [standalone example](../ink-mixture/example.html).

### Atlas Exhibit Poster

Compose an original event poster with typography, accent and aspect settings, without publishing anything. Enter Star display, choose Landscape and Teal. Preview title updates and summary reads TEAL · LANDSCAPE. Blank title remains blank; text cannot execute code and no actual publishing occurs. For the implementation contract refer to the [component API](../atlas-exhibit-poster/API.md) and [standalone example](../atlas-exhibit-poster/example.html).

### Atlas Itinerary

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes. Add Moon desk twice, add Tea nook, then remove last. Duplicate rejected; total rises to 25 then back to 15 minutes. No station may occur twice; undo drops only latest. For the implementation contract refer to the [component API](../atlas-itinerary/API.md) and [standalone example](../atlas-itinerary/example.html).


Strict v0.2.0 actual installed path/byte proof for exact JS/CSS/types, no source fallback; 29 eligible plus umbrella, Curator/Librarian Roll held. Source fixture outside package; no HTML/art/new declarations/examples/media. No actual exports or npm staging.
