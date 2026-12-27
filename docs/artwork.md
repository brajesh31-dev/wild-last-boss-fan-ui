# Artwork and attribution

All 32 WebP files are newly generated original fan-inspired illustrations. The project is unofficial, not endorsed by the anime's rights holders, and does not reuse official frames, screenshots, logos or copied scripts. Character and series rights remain with the respective rights holders. The original software MIT license expressly excludes fan illustrations and anime IP.

The gallery cover depicts a peaceful fictional celestial manor and golden atlas. The hero is a five-part illustration strip; its portraits are used via CSS background positioning to identify the archivist controls. Each standalone component has its own distinct illustration. The art is decorative and never replaces actual interactive functionality.

Historical neutral v0.1.0 preserved; strict v0.2.0 omits all original/neutral art and HTML, Curator fixed CSS art/names and Librarian Roll named runtime held. No code rewrite to force eligibility.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Celestial Folio Index

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints. Select Stars, lower Latest folio to 5, then search lyra. One matching folio, Lyra note, remains. A search mismatch yields zero records without removing the underlying eight. For the implementation contract refer to the [component API](../celestial-folio-index/API.md) and [standalone example](../celestial-folio-index/example.html).

### Folio Sorter

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering. Sort by Age and reverse. Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. Equal sort keys keep original order; reversing affects the comparison, not ties. For the implementation contract refer to the [component API](../folio-sorter/API.md) and [standalone example](../folio-sorter/example.html).

### Constellation Tags

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set. Toggle Moon, Comet and Garden then attempt Window; toggle Moon off. Only three unique tags are saved; removing Moon leaves two. Fourth selection leaves set unchanged; toggling a selected tag removes it. For the implementation contract refer to the [component API](../constellation-tags/API.md) and [standalone example](../constellation-tags/example.html).

### Manor Lending

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. Lend Lyra atlas twice, then return once. The second checkout is rejected and all six copies become available again. Return is rejected at full capacity; checkout rejected at zero stock. For the implementation contract refer to the [component API](../manor-lending/API.md) and [standalone example](../manor-lending/example.html).

### Atlas Bookmarks

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. Add page 12 twice; change page to 2 and add, then remove page 2. One ribbon remains and page 2 precedes page 12 while present. Blank labels, fractions, out-of-range and duplicate pages reject without adding. For the implementation contract refer to the [component API](../atlas-bookmarks/API.md) and [standalone example](../atlas-bookmarks/example.html).

### Shelf Insignia

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding. Set start 12, then 99 with four labels, then count one. Invalid range clears previews; one label at LY-99 becomes valid. Ranges exceeding two-digit numbering reject; blank prefixes do not generate labels. For the implementation contract refer to the [component API](../shelf-insignia/API.md) and [standalone example](../shelf-insignia/example.html).
