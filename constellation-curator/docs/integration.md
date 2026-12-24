# Constellation Curator — Embedding and packaging

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-constellation-curator-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. A separate code-only edition is staged with neutral art. After successful owner publication, the GitHub Packages install target is `@brajesh31-dev/wild-last-boss-constellation-curator-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. The public npm registry is never used.

To embed the actual independent control, use the tested [embedding example](../example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo.

Before integrating, confirm that the same action produces this independent result: The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo.. Keep the exact filenames and neutral staged art mapping. The [actual iframe example](../example.html) exercises the entrypoint rather than duplicating its markup. If another instance is needed, give it its own document with a descriptive title so identical IDs cannot collide. The source and staged manifests are separate; never publish the illustrated manifest.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).
