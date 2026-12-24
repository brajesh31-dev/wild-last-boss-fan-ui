# Folio Sorter — Regression and review checklist

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Sort by Age and reverse.

Assert actual result: Vela leads ascending; Lyra leads descending; Amber and Draco tie stably.. Confirm this edge case: Equal sort keys keep original order; reversing affects the comparison, not ties.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The immutable tuples remain unchanged; a derived sort compares columns and original positions.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
