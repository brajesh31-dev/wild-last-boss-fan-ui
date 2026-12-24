# Celestial Folio Index — Regression and review checklist

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Select Stars, lower Latest folio to 5, then search lyra.

Assert actual result: One matching folio, Lyra note, remains.. Confirm this edge case: A search mismatch yields zero records without removing the underlying eight.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Static rows carry a section and ordinal; filtering is derived from all three inputs.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
