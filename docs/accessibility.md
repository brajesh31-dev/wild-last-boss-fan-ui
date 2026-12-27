# Accessibility

The controls use native labelled inputs, selects and buttons. Tab moves focus; Enter/Space activates buttons; arrows operate native range and select inputs. Illustrated tile controls preserve focus after rebuilding when appropriate. Summary and status text communicate the real state independently of color. Image alt text describes original illustrations. The gallery focuses the preview title after activation.

Tests exercise 930, 390 and 320 CSS-pixel widths, with reduced-motion preferences at narrow width. Avoid reliance on color alone and preserve visible focus. These checks are targeted regression checks, not a formal accessibility certification. Report keyboard, zoom, contrast and assistive-technology issues through the bug form.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Atlas Bookmarks

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. Add page 12 twice; change page to 2 and add, then remove page 2. One ribbon remains and page 2 precedes page 12 while present. Blank labels, fractions, out-of-range and duplicate pages reject without adding. For the implementation contract refer to the [component API](../atlas-bookmarks/API.md) and [standalone example](../atlas-bookmarks/example.html).

### Origami Star

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls. Choose eight points and rotate 40 degrees. The polygon has 16 alternating vertices and the summary updates. The slider bounds prevent zero radii or invalid counts. For the implementation contract refer to the [component API](../origami-star/API.md) and [standalone example](../origami-star/example.html).

### Desk Constellation

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others. Seat first neutral host choice North, reject second North, seat second East, move first South. Two scholars remain seated, North becomes empty. A destination occupied by another scholar rejects before old position is cleared. For the implementation contract refer to the [component API](../desk-constellation/API.md) and [standalone example](../desk-constellation/example.html).

### Ink Mixture

Interpolate between two decorative RGB ink colors with variable blend ratio. Choose black and white and blend 25%, then 100%. Hex output is #404040, then #ffffff. Endpoints equal their chosen color; fractional channels round to integers. For the implementation contract refer to the [component API](../ink-mixture/API.md) and [standalone example](../ink-mixture/example.html).

### Moon Phase Dial

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting. Select step 4 and scale 90. Full is displayed and circle radius equals 90. This is decorative art, never an astronomical ephemeris or real date estimate. For the implementation contract refer to the [component API](../moon-phase-dial/API.md) and [standalone example](../moon-phase-dial/example.html).

### Night Garden Gradient

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint. Set 120 degrees and midpoint 70%; inspect the preview and summary. Summary and preview contain matching angle and midpoint; existing optional CSS payload definition separate. Stop stays between 10 and 90; color input sanitizes hex. For the implementation contract refer to the [component API](../night-garden-gradient/API.md) and [standalone example](../night-garden-gradient/example.html).


Strict host supplies native labels, compatible markup and cleared visuals; verify actual keyboard/focus, changed summaries, 930/390/320 widths, zoom/reflow/motion separately. Curator/Librarian Roll source-only. Decorative sky/coordinates/rings not actual astronomy or navigation. Numeric ratio not formal conformance. No actual downloads or audio.
