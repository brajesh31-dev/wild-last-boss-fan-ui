# Gilded celestial atlas design handbook

The interface is an editorial art atlas, not a generic cyber dashboard. Each folio has a visual scene, a contextual label, a live model and a group of real controls. Ivory reading surfaces (#f8efda) offset violet ink (#34264c); gilded rules (#b88c44), muted teal accents (#236c6f) and pale lavender model backgrounds create a calm, readable hierarchy. Georgia headlines evoke engraved atlas title plates, while plain Arial text and monospace labels distinguish guidance from state.

## A practical hierarchy

Read the title from top left, inspect the illustration and context, then manipulate the live model. Avoid placing important controls within an image. At narrow widths, the grid collapses into a reading order of title, scene, model and controls. Each pressed state must remain clear without relying on color alone. Keep native form widgets with associated labels and visibly outlined keyboard focus. The layout uses explicit min-width safeguards and wraps text rather than enforcing a minimum desktop width.

## Scene and model

The hero has five portrait crops of a single original WebP. The stars in its model are fictional geometry, generated as SVG elements created from a fixed list. Do not imply real astronomical navigation. Use the archive's five star slots as a visual constraint demonstration, not an official power system or recreation of combat scenes. Undo restores model and route direction. The model and text summary are equally important.

## Per-folio design directions
### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. The five-slot array stores named stars, with a reversible direction and clone-based history. Extend the fixed stars and coordinates together; use fictional decorative coordinates, never as real navigation.

### Celestial Folio Index

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints. Static rows carry a section and ordinal; filtering is derived from all three inputs. Add rows with distinct ordinals and update the permitted range when necessary.

### Folio Sorter

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering. The immutable tuples remain unchanged; a derived sort compares columns and original positions. Add sortable columns with explicit numeric/string comparison.

### Constellation Tags

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set. A Set stores selections in order; export serializes the current array. Add tag strings but preserve cap and accessible pressed state.

### Manor Lending

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. A capacity array and mutable current copies drive derived availability and ledger. Define titles with distinct IDs and positive capacities, keeping ledger messages fictional.

### Atlas Bookmarks

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. An array stores page/label objects, sorted numerically; remove uses object identity. Widen the page cap only with bounds and matching input description.

### Shelf Insignia

Preview embossed numbered labels using a chosen prefix, count and start number with zero-padding. All outputs derived from three native fields, no persisted state. Change formatting explicitly and revise the upper bound when increasing digits.

### Observatory Program

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations. The four-slot array contains an activity label or empty string. Only use fictional slots and revise the UI if time window count changes.

### Lantern Contrast

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview. Inputs drive sRGB-to-linear luminance and a derived ratio. Use actual tested foreground/background pairs in your own application; this example is not an audit.

### Lantern Garden Grid

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction. Nine slots store labels; color map determines presentation. Keep the coordinate neighbor calculation consistent if grid dimensions change.

### Origami Star

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls. SVG polygon is regenerated from alternating radii and angular offsets. Adjust visual colors or radius, keeping a square viewBox and finite values.

### Star Tile Repeat

Paint four master tile colors and mirror the pattern over a 4×4 decorative mosaic with an alternate rotation mode. The 4-element master array maps sixteen rendered positions through repeat or reflected coordinates. Extend to larger tiles with explicit coordinate mapping rather than duplicating markup.

### Celestial Tea Tray

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota. Six strings represent slots; count for a design is derived before placement. Change quota independently of tray size, update rejection text and test.

### Reading Weight

Track three fictional readings by completed pages and calculate a weighted total rather than average percentages. Three numeric inputs define individual progress; total uses sum, not equal-weight average. Recalculate denominator if book page limits change and keep max attributes synchronized.

### Librarian Roll

Toggle imaginary librarians through present/late/absent states and compute separate counts. Five objects store names and status; a three-item state list drives cycle. Use only fictional sample labels, never real student attendance data.

### Desk Constellation

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others. Four string slots preserve uniqueness by moving the prior assignment. Extend visible desk choices and array lengths together.

### Notice Atelier

Compose three fictional noticeboard cards and set compact or roomy spacing for preview. The array stores plain-text title/body; spacing is derived from selected layout. Keep text rendering as textContent and original character bounds.

### Craft Reserve

Track fictional paper crafting stock and reservation counts separately, respecting available quantity. The reserved array changes only after range validation; available is capacity minus reserve. Use finite integer capacities and independently identify items.

### Reflection Ledger

Save dated fictional reflections, filter independently and export the full chronological list. An array of date/note pairs is sorted lexicographically by ISO date. Use fictional dates and note examples; do not collect real personal reflections.

### Moon Calligraphy

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size. Text and typography properties derive from three native inputs. Adapt font families locally; keep text rendered as plain text.

### Ink Mixture

Interpolate between two decorative RGB ink colors with variable blend ratio. Hex is converted to channels then linearly interpolated in RGB coordinates. Use a different color space only after changing formula and corresponding docs/tests.

### Paper Layer Stack

Reorder three translucent decorative paper layers, adjust selected opacity and restore previous edits. Ordered array reflects stacking; each object stores label, color and opacity. Add layers with unique names, update choices and initial stack.

### Star Memory

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection. Eight motifs, open indices, matched Set and move counter form the state. Keep exactly two of each motif when extending; update grid and total.

### Screen Lattice

Design a decorative paper window lattice with horizontal and vertical divisions and frame width. SVG draws r−1 horizontal and c−1 vertical lines. Change viewport and spacing together to preserve panel proportions.

### Atlas Exhibit Poster

Compose an original event poster with typography, accent and aspect settings, without publishing anything. Native fields drive text and CSS aspect ratio/accent. Add theme definitions and keep options synchronized.

### Moon Phase Dial

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting. Index chooses label and clip geometry; scale is radius. Use artistic swatches; retain explicit illustrative disclaimer.

### Armillary Alignment

Rotate three decorative rings to match their target angle offsets and show alignment tolerance. Three slider values map SVG ellipse transformations; targets fixed. Change target offsets with displayed instructions and scenario assertions.

### Atlas Coordinate Pin

Place a decorative coordinate marker on a bounded paper grid and mirror its x position. Inputs constrained 0–10; render offset +10 and multiply by 20. Change ViewBox/grid step together; preserve exact coordinate math.

### Atlas Itinerary

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes. Ordered unique station names map fixed durations. Change sample durations and update expected cumulative sums.

### Star Catalogue

Filter fictional star motif cards by icon family and rating, with a favorite-only toggle. Static motifs and a favorites Set; visible results derive from all filters. Add unique motif names and ratings within the bounded range.

### Night Garden Gradient

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint. The CSS expression is derived only from trusted bounded native fields. Add more stops with ordered positions and tests; do not assemble styles from arbitrary script.


Strict consumers own compatible markup and independently cleared visuals. Original31 source scenes and32 art preserved, held Curator and Librarian Roll source only. Historical neutral replacement format preserved, strict no art/HTML. Decorative coordinate/ring/sky models not astronomy, navigation or targeting. Numeric contrast not certification.
