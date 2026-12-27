# The Wild Last Boss Celestial Atlas

![An illustrated celestial manor atlas: ivory paper, gilded borders, black wings and star charts](art/diary-cover.webp)

An **unofficial fan-inspired UI library** for a peaceful fantasy constellation archive, from a fictional celestial manor to a craft atelier. Explore 31 independent, functional browser components inspired by the visual world of *A Wild Last Boss Appeared!* (*Yasei no Last Boss ga Arawareta!*). Each folio uses original generated illustration, real local input and a visible model. It is neither an official adaptation nor a game replica.

[Live gallery](https://brajesh31-dev.github.io/wild-last-boss-fan-ui/) · [Repository](https://github.com/brajesh31-dev/wild-last-boss-fan-ui) · [Official anime reference](https://lastboss-anime.com/) · [Design handbook](DESIGN.md)

## Contents

- [Start with the illustrated atlas](#start-with-the-illustrated-atlas)
- [Install and integrate](#install-and-integrate)
- [Component catalogue](#component-catalogue)
- [Native worked recipes](#native-worked-recipes)
- [Strict package inventory](docs/packages.md)
- [Working with the source](#working-with-the-source)
- [Testing and release](#testing-and-release)
- [Privacy and licensing](#privacy-and-licensing)
- [Further reading](#further-reading)

## Start with the illustrated atlas

The atlas is an editorial collection rather than a dashboard. Dark violet ink and deep midnight panels establish the scene; bright ivory reading surfaces and antique gold rules keep the controls distinct. Teal identifies selected controls in several folios. Original illustrations are adjacent to their appropriate interaction and never stand in for the actual control. A small live model takes the user's input, and status messages explain new states.

![Five celestial archivist portrait panels](constellation-curator/assets/constellation-curator.webp)

Open [Constellation Curator](constellation-curator/index.html) first. It uses a five-person roster, a five-slot route and interactive star assignments. Select first illustrated archivist, assign Lyra, then select second archivist. Reusing Lyra is rejected so every person retains a unique star. Assign Vela and three further stars to complete the map; reverse its direction, then undo and compare the output. This is a local fictional puzzle, not a map of the physical sky or an attempt to reproduce the story's fictional magic. The portraits can be navigated with the keyboard and activation preserves focus on the chosen archivist. The route itself is expressed as both visible SVG and text, with the number of assigned stars in the summary.

Choose a section in the gallery to browse or type a fragment of a component title into search. Preview through the embedded iframe, or open the standalone page to use it in a larger window. A filter changes which catalogue entries are shown; it does not mutate the component state. Each example uses its own folder and can be opened separately without the gallery.

## Install and integrate

The illustrated source is private package material in the npm sense: its manifest prevents accidental publication. Clone or download the repository to a working directory and open the root index directly. Plain HTML, CSS and JavaScript have no runtime install step. For an optional local server, run:
```sh
python3 -m http.server 8000 --bind 127.0.0.1
```
Open the local server at port 8000. From the gallery, every link and example uses a relative path; preserve the folder tree when deploying at a subpath such as GitHub Pages.

An existing locally verified illustrated archive can be installed without a registry:
```sh
npm install --offline ./brajesh31-dev-wild-last-boss-fan-ui-0.1.0.tgz
```
Historical v0.1.0: 32 public -code versions and one release with 34 explicit assets (32 archives plus integrity documents), neutral HTML/SVG edition, preserved. Verified strict GitHub v0.2.0 uses 29 eligible exact original JS/CSS controls plus umbrella with reviewed existing generic type-only declarations, approved code-focused docs/license/metadata. Constellation Curator held fixed CSS WebP/named JS; Librarian Roll held named runtime. Desk Constellation generic host options must be neutral, no named source HTML values in candidate. New unsuffixed identities @brajesh31-dev/wild-last-boss-<slug> and @brajesh31-dev/wild-last-boss-fan-ui. Three forms (GitHub organization, personal npm, organization npm), 30 each, 90 verified offline variants (60 offline npm forms, staging deferred). New strict excludes all HTML/art/neutral replacements/examples/new declarations/protected names/media/audio/tools/dependencies. Original private illustrated manifests and source/art remain; do not rewrite to force eligibility. New GitHub package versions and named releases verified separately.

Historical [v0.1.0 release](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/releases/tag/v0.1.0). Once an actual verified strict archive exists, install in a clean offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Supply compatible labeled markup before IIFE, separate document, own cleared visuals; strict package has no source page or artwork. Existing generic type-only declarations describe actual contracts, not callable runtime exports. Verify actual installed JS/CSS paths and original response bytes, no source fallback. See [package inventory](docs/packages.md), [release](docs/release.md) and [integration](docs/integration.md).

Each component comes with a short installation command, an exact independent manifest, standalone example, CSS tokens, accessibility and state guides, selectors, tests and fixtures. For host integration prefer an iframe with a meaningful title and bounded width. The host controls layout; avoid global stylesheet import or combining component scripts that expect their own DOM. See [integration](docs/integration.md) for isolation and paths.

## Component catalogue

The five themed desks below are followed by each independent control. Each illustration previews the actual scene. The linked guide records real actions and expected outcomes rather than presenting only a screenshot.

### Celestial Archive

#### Constellation Curator

<img src="constellation-curator/assets/constellation-curator.webp" width="260" alt="Constellation Curator original celestial illustration">

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Design a constrained illustrated star route without duplicates. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments.

[Open control](constellation-curator/index.html) · [Guide](constellation-curator/README.md) · [Embed example](constellation-curator/example.html) · [API](constellation-curator/API.md)

### Archive Desk

#### Celestial Folio Index

<img src="celestial-folio-index/assets/celestial-folio-index.webp" width="260" alt="Celestial Folio Index original celestial illustration">

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints. Find a particular fictional folio when multiple filters overlap. One matching folio, Lyra note, remains. A search mismatch yields zero records without removing the underlying eight.

[Open control](celestial-folio-index/index.html) · [Guide](celestial-folio-index/README.md) · [Embed example](celestial-folio-index/example.html) · [API](celestial-folio-index/API.md)

#### Folio Sorter

<img src="folio-sorter/assets/folio-sorter.webp" width="260" alt="Folio Sorter original celestial illustration">

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering. Inspect how a stable sort handles ties. Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. Equal sort keys keep original order; reversing affects the comparison, not ties.

[Open control](folio-sorter/index.html) · [Guide](folio-sorter/README.md) · [Embed example](folio-sorter/example.html) · [API](folio-sorter/API.md)

#### Constellation Tags

<img src="constellation-tags/assets/constellation-tags.webp" width="260" alt="Constellation Tags original celestial illustration">

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set. Use a small cap to make tagging deliberate. Only three unique tags are saved; removing Moon leaves two. Fourth selection leaves set unchanged; toggling a selected tag removes it.

[Open control](constellation-tags/index.html) · [Guide](constellation-tags/README.md) · [Embed example](constellation-tags/example.html) · [API](constellation-tags/API.md)

#### Manor Lending

<img src="manor-lending/assets/manor-lending.webp" width="260" alt="Manor Lending original celestial illustration">

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. Test fixed copy capacity in an imaginary lending desk. The second checkout is rejected and all six copies become available again. Return is rejected at full capacity; checkout rejected at zero stock.

[Open control](manor-lending/index.html) · [Guide](manor-lending/README.md) · [Embed example](manor-lending/example.html) · [API](manor-lending/API.md)

#### Atlas Bookmarks

<img src="atlas-bookmarks/assets/atlas-bookmarks.webp" width="260" alt="Atlas Bookmarks original celestial illustration">

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. Organize sample reading destinations without duplicate pages. One ribbon remains and page 2 precedes page 12 while present. Blank labels, fractions, out-of-range and duplicate pages reject without adding.

[Open control](atlas-bookmarks/index.html) · [Guide](atlas-bookmarks/README.md) · [Embed example](atlas-bookmarks/example.html) · [API](atlas-bookmarks/API.md)

#### Shelf Insignia

<img src="shelf-insignia/assets/shelf-insignia.webp" width="260" alt="Shelf Insignia original celestial illustration">

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding. Generate printable fictional labels with exact bounded numbering. Invalid range clears previews; one label at LY-99 becomes valid. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels.

[Open control](shelf-insignia/index.html) · [Guide](shelf-insignia/README.md) · [Embed example](shelf-insignia/example.html) · [API](shelf-insignia/API.md)

### Night Garden

#### Observatory Program

<img src="observatory-program/assets/observatory-program.webp" width="260" alt="Observatory Program original celestial illustration">

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations. Compose a non-real sample schedule with finite slots. Two accepted windows fill four slots and clear restores availability. Overlap and out-of-bounds length reject without overwriting slots.

[Open control](observatory-program/index.html) · [Guide](observatory-program/README.md) · [Embed example](observatory-program/example.html) · [API](observatory-program/API.md)

#### Lantern Contrast

<img src="lantern-contrast/assets/lantern-contrast.webp" width="260" alt="Lantern Contrast original celestial illustration">

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview. Inspect sample color contrast mathematically rather than claiming accessibility certification. The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. Ratio is symmetric under swapping; same color has minimum contrast.

[Open control](lantern-contrast/index.html) · [Guide](lantern-contrast/README.md) · [Embed example](lantern-contrast/example.html) · [API](lantern-contrast/API.md)

#### Lantern Garden Grid

<img src="lantern-garden-grid/assets/lantern-garden-grid.webp" width="260" alt="Lantern Garden Grid original celestial illustration">

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction. Compose an ornamental grid with a tangible adjacency constraint. Different neighbor colors are accepted; removal decreases count. Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites.

[Open control](lantern-garden-grid/index.html) · [Guide](lantern-garden-grid/README.md) · [Embed example](lantern-garden-grid/example.html) · [API](lantern-garden-grid/API.md)

#### Origami Star

<img src="origami-star/assets/origami-star.webp" width="260" alt="Origami Star original celestial illustration">

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls. Preview visually symmetric geometry without giving crafting or hazardous instructions. The polygon has 16 alternating vertices and the summary updates. The slider bounds prevent zero radii or invalid counts.

[Open control](origami-star/index.html) · [Guide](origami-star/README.md) · [Embed example](origami-star/example.html) · [API](origami-star/API.md)

#### Star Tile Repeat

<img src="star-tile-repeat/assets/star-tile-repeat.webp" width="260" alt="Star Tile Repeat original celestial illustration">

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode. Learn how motif repetition and reflection change assignment. The first tile is red and mirrored fourth tile references A. Changing pattern does not change the four master colors.

[Open control](star-tile-repeat/index.html) · [Guide](star-tile-repeat/README.md) · [Embed example](star-tile-repeat/example.html) · [API](star-tile-repeat/API.md)

#### Celestial Tea Tray

<img src="celestial-tea-tray/assets/celestial-tea-tray.webp" width="260" alt="Celestial Tea Tray original celestial illustration">

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota. Arrange paper tokens and test a per-design cap. Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. Occupied slots release their token; rejected quota consumes no slot.

[Open control](celestial-tea-tray/index.html) · [Guide](celestial-tea-tray/README.md) · [Embed example](celestial-tea-tray/example.html) · [API](celestial-tea-tray/API.md)

### Study Hall

#### Reading Weight

<img src="reading-weight/assets/reading-weight.webp" width="260" alt="Reading Weight original celestial illustration">

Track three fictional readings by completed pages and calculate a weighted total rather than average percentages. Combine uneven book lengths into a meaningful page-weighted total. Thirty-five pages of the total one hundred are marked. Ranges keep progress between zero and each book length.

[Open control](reading-weight/index.html) · [Guide](reading-weight/README.md) · [Embed example](reading-weight/example.html) · [API](reading-weight/API.md)

#### Librarian Roll

<img src="librarian-roll/assets/librarian-roll.webp" width="260" alt="Librarian Roll original celestial illustration">

Toggle imaginary librarians through present/late/absent states and compute separate counts. Demonstrate a fictional three-state choice with separate roll totals. First row Present, second Late; no actual file output invoked. A third activation would cycle Late back to Absent.

[Open control](librarian-roll/index.html) · [Guide](librarian-roll/README.md) · [Embed example](librarian-roll/example.html) · [API](librarian-roll/API.md)

#### Desk Constellation

<img src="desk-constellation/assets/desk-constellation.webp" width="260" alt="Desk Constellation original celestial illustration">

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others. Assign sample desks without duplicate scholar occupancy. Two scholars remain seated, North becomes empty. A destination occupied by another scholar rejects before old position is cleared.

[Open control](desk-constellation/index.html) · [Guide](desk-constellation/README.md) · [Embed example](desk-constellation/example.html) · [API](desk-constellation/API.md)

#### Notice Atelier

<img src="notice-atelier/assets/notice-atelier.webp" width="260" alt="Notice Atelier original celestial illustration">

Compose three fictional noticeboard cards and set compact or roomy spacing for preview. Compose sample notes with a fixed display budget. Spacing becomes 18 pixels; note count drops from two to one. At three notes or empty fields, addition rejects without changing card list.

[Open control](notice-atelier/index.html) · [Guide](notice-atelier/README.md) · [Embed example](notice-atelier/example.html) · [API](notice-atelier/API.md)

#### Craft Reserve

<img src="craft-reserve/assets/craft-reserve.webp" width="260" alt="Craft Reserve original celestial illustration">

Track fictional paper crafting stock and reservation counts separately, respecting available quantity. Keep imaginary reservations within stock bounds. The total ends at one reserved. Reject fractional, zero, oversize and negative resulting quantities.

[Open control](craft-reserve/index.html) · [Guide](craft-reserve/README.md) · [Embed example](craft-reserve/example.html) · [API](craft-reserve/API.md)

#### Reflection Ledger

<img src="reflection-ledger/assets/reflection-ledger.webp" width="260" alt="Reflection Ledger original celestial illustration">

Save dated fictional reflections, filter independently and export the full chronological list. Separate local filtering from export semantics. Zero visible entries but one saved entry, existing complete local JSON definition remains separate from filtered projection. Empty date or note is rejected; search never alters the data.

[Open control](reflection-ledger/index.html) · [Guide](reflection-ledger/README.md) · [Embed example](reflection-ledger/example.html) · [API](reflection-ledger/API.md)

### Paper Atelier

#### Moon Calligraphy

<img src="moon-calligraphy/assets/moon-calligraphy.webp" width="260" alt="Moon Calligraphy original celestial illustration">

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size. Explore a typography sample without rendering untrusted markup. The actual text writing-mode becomes vertical-rl with size 33. Empty text stays empty; native slider constrains font size.

[Open control](moon-calligraphy/index.html) · [Guide](moon-calligraphy/README.md) · [Embed example](moon-calligraphy/example.html) · [API](moon-calligraphy/API.md)

#### Ink Mixture

<img src="ink-mixture/assets/ink-mixture.webp" width="260" alt="Ink Mixture original celestial illustration">

Interpolate between two decorative RGB ink colors with variable blend ratio. Compare adjustable digital RGB interpolation. Hex output is #404040, then #ffffff. Endpoints equal their chosen color; fractional channels round to integers.

[Open control](ink-mixture/index.html) · [Guide](ink-mixture/README.md) · [Embed example](ink-mixture/example.html) · [API](ink-mixture/API.md)

#### Paper Layer Stack

<img src="paper-layer-stack/assets/paper-layer-stack.webp" width="260" alt="Paper Layer Stack original celestial illustration">

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits. Distinguish ordering from layer content and make them reversible. Moon remains front but opacity returns to 65%. Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot.

[Open control](paper-layer-stack/index.html) · [Guide](paper-layer-stack/README.md) · [Embed example](paper-layer-stack/example.html) · [API](paper-layer-stack/API.md)

#### Star Memory

<img src="star-memory/assets/star-memory.webp" width="260" alt="Star Memory original celestial illustration">

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection. Exercise a memory model without timers or hidden scores. One correct pair and one move, then zero. Wrong pairs remain displayed until next click; matched cards are disabled.

[Open control](star-memory/index.html) · [Guide](star-memory/README.md) · [Embed example](star-memory/example.html) · [API](star-memory/API.md)

#### Screen Lattice

<img src="screen-lattice/assets/screen-lattice.webp" width="260" alt="Screen Lattice original celestial illustration">

Design a decorative paper window lattice with horizontal and vertical divisions and frame width. Preview a geometric lattice with independent row and column inputs. 18 panes and seven internal lines. Inputs enforce two to eight subdivisions; outer perimeter remains one rect.

[Open control](screen-lattice/index.html) · [Guide](screen-lattice/README.md) · [Embed example](screen-lattice/example.html) · [API](screen-lattice/API.md)

#### Atlas Exhibit Poster

<img src="atlas-exhibit-poster/assets/atlas-exhibit-poster.webp" width="260" alt="Atlas Exhibit Poster original celestial illustration">

Compose an original event poster with typography, accent and aspect settings, without publishing anything. Compose a fictional gallery poster with live layout preview. Preview title updates and summary reads TEAL · LANDSCAPE. Blank title remains blank; text cannot execute code and no actual publishing occurs.

[Open control](atlas-exhibit-poster/index.html) · [Guide](atlas-exhibit-poster/README.md) · [Embed example](atlas-exhibit-poster/example.html) · [API](atlas-exhibit-poster/API.md)

### Celestial Studio

#### Moon Phase Dial

<img src="moon-phase-dial/assets/moon-phase-dial.webp" width="260" alt="Moon Phase Dial original celestial illustration">

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting. Browse eight named fictional atlas silhouettes. Full is displayed and circle radius equals 90. This is decorative art, never an astronomical ephemeris or real date estimate.

[Open control](moon-phase-dial/index.html) · [Guide](moon-phase-dial/README.md) · [Embed example](moon-phase-dial/example.html) · [API](moon-phase-dial/API.md)

#### Armillary Alignment

<img src="armillary-alignment/assets/armillary-alignment.webp" width="260" alt="Armillary Alignment original celestial illustration">

Rotate three decorative rings to match their target angle offsets and show alignment tolerance. Play a purely decorative ring alignment puzzle. Three rings match target tolerance. A difference greater than five degrees fails that ring; values are unrelated to real navigation.

[Open control](armillary-alignment/index.html) · [Guide](armillary-alignment/README.md) · [Embed example](armillary-alignment/example.html) · [API](armillary-alignment/API.md)

#### Atlas Coordinate Pin

<img src="atlas-coordinate-pin/assets/atlas-coordinate-pin.webp" width="260" alt="Atlas Coordinate Pin original celestial illustration">

Place a decorative coordinate marker on a bounded paper grid and mirror its x position. Map an abstract grid value into graphic coordinates. Marker moves to abstract (6, 8) at SVG x=130. Mirroring twice returns the initial column; grid is not geography.

[Open control](atlas-coordinate-pin/index.html) · [Guide](atlas-coordinate-pin/README.md) · [Embed example](atlas-coordinate-pin/example.html) · [API](atlas-coordinate-pin/API.md)

#### Atlas Itinerary

<img src="atlas-itinerary/assets/atlas-itinerary.webp" width="260" alt="Atlas Itinerary original celestial illustration">

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes. Organize a fictional stationery reading route and cumulative duration. Duplicate rejected; total rises to 25 then back to 15 minutes. No station may occur twice; undo drops only latest.

[Open control](atlas-itinerary/index.html) · [Guide](atlas-itinerary/README.md) · [Embed example](atlas-itinerary/example.html) · [API](atlas-itinerary/API.md)

#### Star Catalogue

<img src="star-catalogue/assets/star-catalogue.webp" width="260" alt="Star Catalogue original celestial illustration">

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle. Filter decorative collectible motifs using rating and favorites. One motif then zero after unfavorite. Favorite-only does not remove data; no real product rating or account.

[Open control](star-catalogue/index.html) · [Guide](star-catalogue/README.md) · [Embed example](star-catalogue/example.html) · [API](star-catalogue/API.md)

#### Night Garden Gradient

<img src="night-garden-gradient/assets/night-garden-gradient.webp" width="260" alt="Night Garden Gradient original celestial illustration">

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint. Explore reusable digital color tokens and gradient export. Summary and preview contain matching angle and midpoint; existing optional CSS payload definition separate. Stop stays between 10 and 90; color input sanitizes hex.

[Open control](night-garden-gradient/index.html) · [Guide](night-garden-gradient/README.md) · [Embed example](night-garden-gradient/example.html) · [API](night-garden-gradient/API.md)

## Native worked recipes

All 31 synthetic behaviors derive from existing real fixture and source scenario code, not a new observed browser pass. No actual astronomy, navigation, targeting, health advice, finance, booking, records, communications, audio or file creation. Existing local Blob payload definitions may be intercepted rather than saving files; this documentation review performs no downloads.

| Control | Try | Expected | Model boundary |
|---|---|---|---|
| [Constellation Curator](constellation-curator/index.html) | Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. | The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. | An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. Held fixed artwork and named JS; symbolic decorative stars. |
| [Celestial Folio Index](celestial-folio-index/index.html) | Select Stars, lower Latest folio to 5, then search lyra. | One matching folio, Lyra note, remains. | A search mismatch yields zero records without removing the underlying eight. |
| [Folio Sorter](folio-sorter/index.html) | Sort by Age and reverse. Inspect the named live model and verify the expected summary before resetting. | Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. | Equal sort keys keep original order; reversing affects the comparison, not ties. |
| [Constellation Tags](constellation-tags/index.html) | Toggle Moon, Comet and Garden then attempt Window; toggle Moon off. | Only three unique tags are saved; removing Moon leaves two. | Fourth selection leaves set unchanged; toggling a selected tag removes it. |
| [Manor Lending](manor-lending/index.html) | Lend Lyra atlas twice, then return once. | The second checkout is rejected and all six copies become available again. | Return is rejected at full capacity; checkout rejected at zero stock. |
| [Atlas Bookmarks](atlas-bookmarks/index.html) | Add page 12 twice; change page to 2 and add, then remove page 2. | One ribbon remains and page 2 precedes page 12 while present. | Blank labels, fractions, out-of-range and duplicate pages reject without adding. |
| [Shelf Insignia](shelf-insignia/index.html) | Set start 12, then 99 with four labels, then count one. | Invalid range clears previews; one label at LY-99 becomes valid. | Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels. Decorative label, not official credential. |
| [Observatory Program](observatory-program/index.html) | Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear. | Two accepted windows fill four slots and clear restores availability. | Overlap and out-of-bounds length reject without overwriting slots. |
| [Lantern Contrast](lantern-contrast/index.html) | Choose white and black, swap, then make both black. | The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. | Ratio is symmetric under swapping; same color has minimum contrast. Numeric contrast does not establish conformance. |
| [Lantern Garden Grid](lantern-garden-grid/index.html) | Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1. | Different neighbor colors are accepted; removal decreases count. | Only orthogonal in-row/column neighbors count; occupied click removes rather than overwrites. |
| [Origami Star](origami-star/index.html) | Choose eight points and rotate 40 degrees. | The polygon has 16 alternating vertices and the summary updates. | The slider bounds prevent zero radii or invalid counts. |
| [Star Tile Repeat](star-tile-repeat/index.html) | Paint master A red and switch Mirror. | The first tile is red and mirrored fourth tile references A. | Changing pattern does not change the four master colors. |
| [Celestial Tea Tray](celestial-tea-tray/index.html) | Place Moon in two slots, attempt a third, switch Cloud and place again. | Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. | Occupied slots release their token; rejected quota consumes no slot. |
| [Reading Weight](reading-weight/index.html) | Finish Short atlas and read 15 pages of Journal. | Thirty-five pages of the total one hundred are marked. | Ranges keep progress between zero and each book length. |
| [Librarian Roll](librarian-roll/index.html) | Activate first synthetic roster row once and second twice. | First row Present, second Late; no actual file output invoked. | A third activation would cycle Late back to Absent. Held named runtime; no actual attendance. |
| [Desk Constellation](desk-constellation/index.html) | Seat first neutral host choice North, reject second North, seat second East, move first South. | Two scholars remain seated, North becomes empty. | A destination occupied by another scholar rejects before old position is cleared. Host-owned neutral options only; no actual seating or bookings. |
| [Notice Atelier](notice-atelier/index.html) | Pin initial note then Quiet archive, switch Roomy and remove latter. | Spacing becomes 18 pixels; note count drops from two to one. | At three notes or empty fields, addition rejects without changing card list. |
| [Craft Reserve](craft-reserve/index.html) | Reserve two Paper, reject another twelve, release one. | The total ends at one reserved. | Reject fractional, zero, oversize and negative resulting quantities. Toy resources, no actual procurement. |
| [Reflection Ledger](reflection-ledger/index.html) | Save the initial reflection, search garden, then inspect saved count. | Zero visible entries but one saved entry, existing complete local JSON definition remains separate from filtered projection. | Empty date or note is rejected; search never alters the data. Synthetic text only, no real private diary. |
| [Moon Calligraphy](moon-calligraphy/index.html) | Switch to Vertical and set size 33. | The actual text writing-mode becomes vertical-rl with size 33. | Empty text stays empty; native slider constrains font size. |
| [Ink Mixture](ink-mixture/index.html) | Choose black and white and blend 25%, then 100%. | Hex output is #404040, then #ffffff. | Endpoints equal their chosen color; fractional channels round to integers. |
| [Paper Layer Stack](paper-layer-stack/index.html) | Bring Moon front, set opacity 30, undo. | Moon remains front but opacity returns to 65%. | Undo takes cloned layer objects so editing opacity cannot mutate a saved snapshot. |
| [Star Memory](star-memory/index.html) | Reveal first and sixth cards; reset. | One correct pair and one move, then zero. | Wrong pairs remain displayed until next click; matched cards are disabled. |
| [Screen Lattice](screen-lattice/index.html) | Choose 3 rows, 6 columns. Inspect the named live model and verify the expected summary before resetting. | 18 panes and seven internal lines. | Inputs enforce two to eight subdivisions; outer perimeter remains one rect. |
| [Atlas Exhibit Poster](atlas-exhibit-poster/index.html) | Enter Star display, choose Landscape and Teal. | Preview title updates and summary reads TEAL · LANDSCAPE. | Blank title remains blank; text cannot execute code and no actual publishing occurs. |
| [Moon Phase Dial](moon-phase-dial/index.html) | Select step 4 and scale 90. Inspect the named live model and verify the expected summary before resetting. | Full is displayed and circle radius equals 90. | This is decorative art, never an astronomical ephemeris or real date estimate. |
| [Armillary Alignment](armillary-alignment/index.html) | Set rings to 45, 120 and 270, check alignment. | Three rings match target tolerance. | A difference greater than five degrees fails that ring; values are unrelated to real navigation. Decorative puzzle, no real orientation or direction. |
| [Atlas Coordinate Pin](atlas-coordinate-pin/index.html) | Set column 4 and row 8; mirror x. | Marker moves to abstract (6, 8) at SVG x=130. | Mirroring twice returns the initial column; grid is not geography. |
| [Atlas Itinerary](atlas-itinerary/index.html) | Add Moon desk twice, add Tea nook, then remove last. | Duplicate rejected; total rises to 25 then back to 15 minutes. | No station may occur twice; undo drops only latest. |
| [Star Catalogue](star-catalogue/index.html) | Favorite Ivory wing, choose Wing, rating 4 and Favorites only; then unfavorite. | One motif then zero after unfavorite. | Favorite-only does not remove data; no real product rating or account. |
| [Night Garden Gradient](night-garden-gradient/index.html) | Set 120 degrees and midpoint 70%; inspect the preview and summary. | Summary and preview contain matching angle and midpoint; existing optional CSS payload definition separate. | Stop stays between 10 and 90; color input sanitizes hex. |

## Working with the source

Source lives in the matching folder named by its slug. Start with its HTML source, then read the CSS tokens and JavaScript implementation. Review the component-specific state document before extending validation: visual indicators, live status and model values must agree. Fixture inputs are artificial and local; do not introduce personal information or real credentials. The gallery manifest is maintained in the root package and gallery script; update both for a new independent component. Make each meaningful file change a single commit, rather than creating synthetic changes or empty commits.

Without dependencies, open an independent HTML page, use the browser keyboard and inspect the model. Change one palette token to see the local style effect. If labels or options change, update the contract fixtures and browser assertions. Do not remove status, accessible names or focus indicators. Visual references are suggestions for this fictional atlas, not an instruction to copy existing show assets.

```mermaid
flowchart TD
  G[Illustrated source gallery] --> I[Independent iframe]
  I --> D[Native labels and handlers]
  D --> M[Fictional local model]
  M --> O[Text, CSS and decorative SVG]
  M --> U[Snapshot undo where present]
  P[Strict local archive] --> C[Installed JS and CSS]
  C --> H[Compatible isolated host markup]
  H --> V[Native state and exact response bytes]
```

## Testing and release

Development-only Playwright is locked under tools/test-runtime. Install the lock, then Chromium shell before starting the browser suite. Run the commands below from the root; browser installation may require network access.

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run verify:contracts
npm run verify:docs
npm run verify:security
npm run verify:browser
node tools/test-examples.cjs
npm run verify:archives
## Historical neutral release check; see separate release runbook.
```

There are three independent viewport scenarios per component and gallery: 930, 390 and 320 pixels including reduced motion. Assertions cover actual changing output, not screenshot existence. Separate embedding checks load each example. Local archives are installed offline and checked separately. Historical neutral staged checks remain distinct from current strict archive and actual installed original-code checks. Source, installed/archive, security/advisory, Pages and release separately observed. The GitHub Actions workflows gate deploys and authorized publication; triggering independent release and package workflows is not automatic. Read the [release guide](docs/release.md) before choosing either.

## Privacy and licensing

The browser examples use local in-memory state, with explicit local downloads where provided. No accounts, telemetry, live anime imagery, external APIs or background services are required. A refresh restores the sample state; Existing local file definitions are separate from communication and new test verification intercepts local Blob data without creating files. Host or browser extensions may have their own policies outside this code.

[LICENSE](LICENSE) applies to original software only. The source includes original generated fan-inspired illustrations; anime names, character likenesses and related rights remain with their respective owners. Historical v0.1.0 used neutral replacement assets. Verified strict GitHub v0.2.0 excludes all artwork including replacements, HTML and held named-runtime controls. This project is unofficial and is not sponsored or endorsed. Do not reuse anime IP under the mistaken assumption that MIT licenses it.

## Further reading

- [Design handbook](DESIGN.md), [accessibility](docs/accessibility.md), [component architecture](docs/architecture.md), [embedding](docs/integration.md).
- [Quality and tests](docs/testing.md), [security and privacy](SECURITY.md), [performance](docs/performance.md).
- [Contribution process](CONTRIBUTING.md), [support](SUPPORT.md), [changes](CHANGELOG.md), [conduct](CODE_OF_CONDUCT.md).
- [Release and package boundary](docs/release.md), [art and attribution](docs/artwork.md), [maintenance](docs/maintenance.md).

- [Strict package inventory](docs/packages.md), [Privacy](PRIVACY.md), [Notice](NOTICE.md).

## Verified distribution

30 new public GitHub package versions and named prereleases (29 individual controls and umbrella), with 90 exact verified release attachments. The 32 historical -code v0.1.0 packages and original release with 34 explicit attachments remain unchanged. 60 npm-ready archives across personal and organization scopes are prepared offline, not submitted. [Exact release evidence](docs/STAGING-INVENTORY.md).

    npm install @brajesh31-dev/wild-last-boss-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts

[Umbrella v0.2.0 archive](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/releases/download/v0.2.0/brajesh31-dev-wild-last-boss-fan-ui-0.2.0.tgz) · [Celestial Tea Tray v0.2.0 archive](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/releases/download/celestial-tea-tray-v0.2.0/brajesh31-dev-wild-last-boss-celestial-tea-tray-0.2.0.tgz). Both downloaded without authentication, matched the recorded SHA-256 and installed independently in clean offline consumers with scripts disabled. GitHub Packages may require registry authentication; the versioned public download is separate.
