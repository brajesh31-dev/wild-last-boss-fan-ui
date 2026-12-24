# Moon Calligraphy — Regression and review checklist

Compose plain-text calligraphy with writing mode, paper tone and a bounded font size.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Switch vertical and set size 33.

Assert actual result: The actual text writing-mode becomes vertical-rl with size 33.. Confirm this edge case: Empty text stays empty; native slider constrains font size.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: Text and typography properties derive from three native inputs.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
