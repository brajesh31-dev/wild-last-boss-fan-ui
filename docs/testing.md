# Testing

Install the pinned browser test runtime in a separate directory; the runtime under tools/test-runtime is private and locked. CI uses the Chromium headless shell only. Set PLAYWRIGHT_MODULE to its Playwright module; if using a pre-provisioned browser set PLAYWRIGHT_BROWSERS_PATH.

```sh
node tools/verify-contracts.cjs
node tools/verify-security.cjs
node tools/verify-all.cjs
bash tools/verify-pack.sh
## Historical neutral archive gate: see release runbook
```

The component runner discovers each test.cjs from the umbrella manifest and executes its scenario with assertions against the actual standalone page. It decodes original art, checks horizontal overflow and page errors and historically tests local exports where applicable. Gallery tests verify 31 results, category and search filters, real iframe interaction and height fitting. A separate embedding test verifies each executable example resolves its actual component. Use TEST_ONLY=component-id for a narrow component regression test. The archive shell script uses a fresh local cache and temp install directories per package with --offline, --ignore-scripts, audit/fund/update disabled. It verifies file presence after installation.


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


Strict v0.2.0 new actual installed paths and original byte proof for individual/umbrella, no source fallback. New fixtures intercept local Blob definition and filename rather than actual download. Historical neutral source and prior checks separate. Hold Curator/Librarian Roll. No HTML/art/replacements/examples/new declarations/media. Public npm staging deferred. [Packages](packages.md).

## Exact release-source gate

The [source contracts](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/actions/runs/52176160218), [installed package contracts](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/actions/runs/52176160114), [Pages verification](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/actions/runs/52176160121), [dependency audit](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/actions/runs/52176160127), and [CodeQL](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/actions/runs/52176159697) Actions and JavaScript/TypeScript passed at `245ab43116b3e1cfb463dbbdbbbf8b08110cd925`. Source edge fixtures: 93 browser cases, 477 actions and 696 assertions. Installed 174 browser cases: 348 exact JS/CSS response comparisons. All 63 canonical Pages paths, sitemap and robots.txt directly responded HTTP 200.
