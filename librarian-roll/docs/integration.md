# Librarian Roll — Embedding and packaging

Toggle imaginary librarians through present/late/absent states and compute separate counts.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-librarian-roll-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. The historical -code v0.1.0 edition uses neutral art; it is distinct from the verified strict v0.2.0 edition. The preserved historical v0.1.0 registry coordinate, if accessible, is `@brajesh31-dev/wild-last-boss-librarian-roll-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. Public npm submission is deferred. Held source-only in new strict v0.2.0 due named franchise runtime and/or fixed CSS illustration coupling. Historical -code v0.1.0 archive/package remains preserved, no new coordinate or public npm submission.

To embed the actual independent control, use the tested [embedding example](../example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.


Activate Aster once, Mira twice; export the roll.

Before integrating, confirm that the same action produces this independent result: Aster is Present, Mira Late; exported second record reflects Late.. Keep exact source filenames for the illustrated or historical neutral example; new strict archive excludes HTML/art. The [actual iframe example](../example.html) exercises the entrypoint rather than duplicating its markup. If another instance is needed, give it its own document with a descriptive title so identical IDs cannot collide. The source and staged manifests are separate; never publish the illustrated manifest.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Native host boundary

Generated buttons name state, redraw restores focus by index; fixture uses positional selector, text counts only. [Advanced integration](advanced-integration.md).
