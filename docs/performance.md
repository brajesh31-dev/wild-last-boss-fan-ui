# Performance and responsive behavior

The application is a finite static collection, not a large server-rendered service. Its normal runtime consists of HTML, CSS, JavaScript and local images, with no production dependencies. This guide documents the observed design choices and how to measure changes. It intentionally does not claim a Lighthouse score, download timing, memory ceiling or mobile network benchmark that was not actually measured.

## Assets and initial navigation

There are 32 distinct original WebP files: one gallery cover, one hero portrait strip, and one original illustration for each of the other 30 controls. At the verified baseline they totaled 5,000,506 bytes. Those are on-disk art bytes, not a measurement of network response size or total page payload. The hero image is wide because it represents five distinct portrait panels. The standard component art is cropped from original themed contact sheets and stored as individual WebPs.

The root gallery uses lazy-loaded component-card images; the browser test forces eager decoding to verify every image exists. A real first visit may not load every lower-page thumbnail immediately, depending on browser behavior. The selected standalone iframe loads one real app and its own art. This is not a dynamically fetched package bundle; all files are static.

Individual standalone panels have no gallery dependency. Serving a single component folder reduces what is needed for that integration. Do not link directly to the full root gallery if you only need the individual atlas folio interaction. The independent embedding example demonstrates a single iframe path.

## Rendering cost and bounded models

The components redraw small DOM sections using replaceChildren and native elements. This allows a straightforward implementation and avoids a framework runtime, but rebuilding a subtree has a cost and can affect focus. The shipped data sets are intentionally small:
- 5 archivist assignments for the hero;
- bounded cells in Lantern Garden Grid;
- four master colors in Star Tile Repeat;
- 8 memory cards;
- bounded reserve quantities and local reflection records;
- limited numeric inputs for shelf label generation;
- small SVG shapes controlled by range inputs.

This is appropriate for local demonstrations. It does not imply the same approach will scale efficiently to tens of thousands of rows or a complex shared state application. If expanding a model, measure the update cost and memory usage; consider incremental keyed rendering instead of replacing the whole subtree. Preserve keyboard focus when elements are recreated.

Several controls allow adding reflections, fixture rows or undo snapshots. The implementations do not impose a global lifetime memory limit. For the intended small fictional session this is manageable, but an unbounded long-running session could grow. A production adaptation should specify data constraints, expiration or persistence and appropriate security handling. Do not advertise durable storage or large-data performance based on these demos.

## Responsive design strategy

The standalone layout uses grid regions with minmax(0,...) columns, wrapping action areas, fixed local padding and breakpoints that collapse the work area on narrow screens. The gallery cards reflow at common breakpoints and filters wrap. Most images use intrinsic dimensions or fixed aspect ratios and contain their own bounds. Flexible CSS units and viewport-aware sizing preserve readable layout.

The actual regression matrix uses 930, 390 and 320 CSS-pixel widths. Each standalone test checks document scroll width <= viewport after loading. The gallery also checks width and tests the real filtered results and iframe height fitting. It forces image decode in the test to catch missing/corrupt assets. Reduced motion is requested for 320 width. This is a concrete tested matrix, not an assertion for every device, zoom setting or text length.

When changing the layout:
1. Open a narrow browser context and use the longest valid input text.
2. Observe the live model as it grows; verify text wraps and no control becomes unreachable.
3. Repeat in the actual gallery preview and standalone page.
4. Check both pointer and keyboard behavior.
5. Run the targeted scenario and then full gallery suite.
6. Avoid fixed widths that override minmax or force horizontal scrolling.

## Media and transitions

The project has no audio, no background video or third-party fonts loaded by runtime. The illustrations are local and decorative. The styles include a reduced-motion media rule and the browser contextualizes one narrow-width case with that preference. If adding motion, prefer short CSS transitions that do not hide feedback or delay validation, and honor the media preference.

For art changes, preserve aspect ratio and relative paths, check WebP decoding and compare file sizes before committing. Do not replace original artwork with copied official images. Historical neutral edition uses SVG replacements; new strict candidate omits art/HTML and relies on host cleared presentation, measure actual consumer separately. No payload speed claim.

## Measuring rather than guessing

Use browser developer tools locally:
- Network panel: disable cache for a cold load, inspect actual transferred bytes and waterfall for the root versus a standalone component.
- Performance panel: record a real interaction (e.g. assigning a folio, filtering a list, editing a decorative bookplate) and inspect scripting, rendering and layout.
- Responsive viewport: set 930, 390, 320 and custom widths; observe scrolling without relying solely on screenshots.
- Memory panel: if testing long sessions, create a representative sequence of additions and resets and inspect whether retained objects grow unexpectedly.

Record date, browser/runtime version, viewport, device and scenario in a performance report. Do not report a synthetic number as representative of all devices. The existing test harness screenshots each component width for visual review and checks no page errors, but does not enforce arbitrary timing thresholds.

## Static build and release artifact

The Pages builder copies only approved package files excluding tools/CI browser dependencies, and verifies 32 index HTML entrypoints, 32 original WebPs and 31 embedding examples. This prevents accidentally publishing a large local browser installation in the site. Historical neutral archive used local SVG substitutes. Strict includes no source or replacement art or HTML. The offline archive checks use isolated temporary directories and files, not a persistent runtime environment.

If improving page-build performance, ensure the artifact whitelist remains explicit and verify counts after changes. Avoid adding a bundler purely to improve a superficial metric; this project intentionally serves independent files. For a real large application, benchmark the target environment and decide on packaging, compression and caching based on measured requirements.

See Testing, Theme customization and Accessibility evaluation.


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
