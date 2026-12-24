# Constellation Tags — Regression and review checklist

Assign up to three unique constellation ribbon tags, toggle them independently and export the selected set.

Test the explicit [browser scenario](../test.cjs) at all three viewport widths. Toggle Moon, Comet and Garden then attempt Window; export and toggle Moon off.

Assert actual result: Only three unique tags are saved; removing Moon leaves two.. Confirm this edge case: Fourth selection leaves set unchanged; toggling a selected tag removes it.

Check no horizontal overflow, no console exceptions, image decode, native control labels, and visible focus. Execute the same scenario with neutral code-only staged assets. Verify offline archive installs using the umbrella runner; the component package must contain its independent entrypoint, docs, scenario and contracts, with no runtime dependencies. Review regressions around the specific state model: A Set stores selections in order; export serializes the current array.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
