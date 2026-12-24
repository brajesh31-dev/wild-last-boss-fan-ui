# Reflection Ledger — Regression and review checklist

Save dated fictional reflections, filter independently and export the full chronological list.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Save the initial reflection, search garden, then export.

Assert actual result: Zero visible entries but one saved entry, present in the JSON export.. Confirm this edge case: Empty date or note is rejected; search never alters the data.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: An array of date/note pairs is sorted lexicographically by ISO date.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
