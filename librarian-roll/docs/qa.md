# Librarian Roll — Regression and review checklist

Toggle imaginary librarians through present/late/absent states and compute separate counts.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Activate Aster once, Mira twice; export the roll.

Assert actual result: Aster is Present, Mira Late; exported second record reflects Late.. Confirm this edge case: A third activation would cycle Late back to Absent.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Five objects store names and status; a three-item state list drives cycle.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
