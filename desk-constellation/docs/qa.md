# Desk Constellation — Regression and review checklist

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Seat Aster North, reject Mira North, seat Mira East, move Aster South.

Assert actual result: Two scholars remain seated, North becomes empty.. Confirm this edge case: A destination occupied by another scholar rejects before old position is cleared.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Four string slots preserve uniqueness by moving the prior assignment.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
