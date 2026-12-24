# Architecture

The root gallery contains an ordered catalog, category buttons, search and a same-origin iframe rendering the selected component. Each component is a folder: index.html, its own stylesheet, its own JavaScript closure, one original WebP under assets, independent package manifest and software-only license.

The component.json contract names the real controls, choices, DOM selectors, entrypoint, scenario and artwork. USAGE explains the actual public DOM interface. example.html embeds the actual standalone page; it is not a screenshot. test.cjs exports the named async scenario loaded by the umbrella browser runner. No shared runtime library is necessary. The utility helpers create DOM nodes and write untrusted input as text.

State is in the component closure and disappears on reload. Downloads are local Blob URLs, revoked after use. The project collects no telemetry or identifying data. The fictional logic models do not operate on real records.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Celestial Folio Index

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints. Select Stars, lower Latest folio to 5, then search lyra. One matching folio, Lyra note, remains. A search mismatch yields zero records without removing the underlying eight. For the implementation contract refer to the [component API](../celestial-folio-index/API.md) and [standalone example](../celestial-folio-index/example.html).

### Folio Sorter

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering. Sort by Age and reverse. Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. Equal sort keys keep original order; reversing affects the comparison, not ties. For the implementation contract refer to the [component API](../folio-sorter/API.md) and [standalone example](../folio-sorter/example.html).

### Constellation Tags

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set. Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off. Only three unique tags are saved; removing Moon leaves two. Fourth selection leaves set unchanged; toggling a selected tag removes it. For the implementation contract refer to the [component API](../constellation-tags/API.md) and [standalone example](../constellation-tags/example.html).

### Manor Lending

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. Lend Lyra atlas twice, then return once. The second checkout is rejected and all six copies become available again. Return is rejected at full capacity; checkout rejected at zero stock. For the implementation contract refer to the [component API](../manor-lending/API.md) and [standalone example](../manor-lending/example.html).

### Atlas Bookmarks

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. Add page 12 twice; change page to 2 and add, then remove page 2. One ribbon remains and page 2 precedes page 12 while present. Blank labels, fractions, out-of-range and duplicate pages reject without adding. For the implementation contract refer to the [component API](../atlas-bookmarks/API.md) and [standalone example](../atlas-bookmarks/example.html).

### Shelf Insignia

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding. Set start 12, then 99 with four labels, then count one. Invalid range clears previews; one label at LY-99 becomes valid. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels. For the implementation contract refer to the [component API](../shelf-insignia/API.md) and [standalone example](../shelf-insignia/example.html).
