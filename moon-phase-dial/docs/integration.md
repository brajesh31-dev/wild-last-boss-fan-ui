# Moon Phase Dial — Embedding and packaging

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-moon-phase-dial-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. A separate code-only edition is staged with neutral art. After successful owner publication, the GitHub Packages install target is `@brajesh31-dev/wild-last-boss-moon-phase-dial-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. The public npm registry is never used.

To embed the actual independent control, use the tested [embedding example](../example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


Select step 4 and scale 90.

Before integrating, confirm that the same action produces this independent result: Full is displayed and circle radius equals 90.. Keep the exact filenames and neutral staged art mapping. The [actual iframe example](../example.html) exercises the entrypoint rather than duplicating its markup. If another instance is needed, give it its own document with a descriptive title so identical IDs cannot collide. The source and staged manifests are separate; never publish the illustrated manifest.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
