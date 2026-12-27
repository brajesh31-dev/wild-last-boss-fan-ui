# Lantern Garden Grid — Embedding and packaging

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-lantern-garden-grid-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. The historical -code v0.1.0 edition uses neutral art; it is distinct from the verified strict edition. The preserved historical v0.1.0 registry coordinate, if accessible, is `@brajesh31-dev/wild-last-boss-lantern-garden-grid-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. Public npm submission is deferred. Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

To embed the actual independent control, use the tested [embedding example](../example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

Before integrating, confirm that the same action produces this independent result: Different neighbor colors are accepted; removal decreases count.. Keep exact source filenames for the illustrated or historical neutral example; new strict archive excludes HTML/art. The [actual iframe example](../example.html) exercises the entrypoint rather than duplicating its markup. If another instance is needed, give it its own document with a descriptive title so identical IDs cannot collide. The source and staged manifests are separate; never publish the illustrated manifest.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Native host boundary

Generated buttons include cell and color/empty, accepted click focus restored; summary count and rejection text. [Advanced integration](advanced-integration.md).
