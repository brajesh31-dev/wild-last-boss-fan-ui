# Star Memory — Regression and review checklist

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Reveal first and sixth cards; reset.

Assert actual result: One correct pair and one move, then zero.. Confirm this edge case: Wrong pairs remain displayed until next click; matched cards are disabled.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Eight motifs, open indices, matched Set and move counter form the state.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
