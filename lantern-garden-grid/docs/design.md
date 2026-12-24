# Lantern Garden Grid — Visual customization

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

The independent stylesheet uses ivory paper, antique gold and violet/teal ink. The original illustration anchors the fictional setting; the interface data remains a separate graphic or text. Keep the coordinate neighbor calculation consistent if grid dimensions change.

Keep summary and status regions visibly distinct. Adjust the exposed [design tokens](../design/tokens.json) and inspect existing responsive grid declarations rather than overriding the gallery. The user-facing example should remain legible with large text and reduced motion; imagery is supplementary, not required to read the result. Preserve the SVG accessibility name if editing graphic elements, and avoid relying exclusively on color to indicate state. Different neighbor colors are accepted; removal decreases count. is the functional target after visual customization.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
