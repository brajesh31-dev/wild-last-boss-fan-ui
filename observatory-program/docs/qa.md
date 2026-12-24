# Observatory Program — Regression and review checklist

Schedule fictional observatory activities in quarter-hour slots and prevent overlapping reservations.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Schedule two slots at 18:00; attempt overlap at 18:15; use 18:30, then clear.

Assert actual result: Two accepted windows fill four slots and clear restores availability.. Confirm this edge case: Overlap and out-of-bounds length reject without overwriting slots.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: The four-slot array contains an activity label or empty string.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
