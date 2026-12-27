# Lantern Garden Grid

<img src="assets/lantern-garden-grid.webp" alt="Original unofficial illustration for Lantern Garden Grid" width="460">

**Night Garden · Independent native browser UI · version 0.1.0**

Arrange lantern markers on a decorative 3×3 grid with a no-adjacent-identical-color rule and clear/remove interaction.

Compose an ornamental grid with a tangible adjacency constraint.

## Walkthrough

Open [index.html](index.html). Place Violet at cell 1, attempt same at cell 2, then switch Gold and place it. Remove cell 1.

**Expected result:** Different neighbor colors are accepted; removal decreases count.

This is the actual local state reflected in the model, not a decorative screenshot. Reload the document to reset the sample. Input may stay local to the page or be explicitly exported by a visible local download control; do not infer persistence across refresh.

### Install and embed

From the component folder, use a local, explicitly offline archive:

```sh
npm pack --offline --ignore-scripts --no-audit --no-fund
npm install --offline --ignore-scripts /path/to/brajesh31-dev-wild-last-boss-lantern-garden-grid-0.1.0.tgz
```

The illustrated package is private to prevent accidental upload. The historical -code v0.1.0 edition uses neutral art; it is distinct from the verified strict edition. The preserved historical v0.1.0 registry coordinate, if accessible, is `@brajesh31-dev/wild-last-boss-lantern-garden-grid-code@0.1.0` with `--registry=https://npm.pkg.github.com`; it requires GitHub package access. Public npm submission is deferred. Verified strict GitHub v0.2.0 edition contains exact original JS/CSS and the existing audited original types/component.d.ts declaration plus package metadata/software license only. It excludes HTML, artwork, neutral substitutions, any newly added selector/type declarations, tests or examples; the existing generic declaration is type-only, not a runtime API. Historical -code v0.1.0 artifact remains preserved. Requires compatible authorized markup; public GitHub version and named release verified; public npm deferred.

To embed the actual independent control, use the tested [embedding example](example.html) from a local static server. An iframe with a descriptive title isolates each component's DOM IDs. The standalone page does not need the gallery. Preserve sibling HTML/CSS/JS and assets relative paths; do not use remote font scripts or external calls.
## Developer guides

- [Detailed usage](USAGE.md) and [API/QA guide](API.md) explain visible commands and state.
- [State model](docs/state.md), [integration](docs/integration.md), [accessibility](docs/accessibility.md) and [troubleshooting](docs/troubleshooting.md).
- [Design customization](docs/design.md), [review checklist](docs/qa.md) and [example guide](docs/example.md).
- [Machine-readable contract](component.json), [control contract](contracts/controls.json), [output contract](contracts/outputs.json), [browser scenario](test.cjs).

## License

The software-only MIT grant does not relicense anime names, fan illustrations or underlying intellectual property. See [LICENSE](LICENSE). The illustrated experience is unofficial and peaceful, with fictional records and decorative diagrams.

## New strict edition coordinate

Only after actual verified publication and authenticated registry access:

```sh
npm install @brajesh31-dev/wild-last-boss-lantern-garden-grid@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Advanced native integration](docs/advanced-integration.md) and [edge-state fixture](tests/edge-state.json) extend the existing docs/tests without runtime changes.

## Verified v0.2.0 release download

[Download exact audited original-code archive](https://github.com/brajesh31-dev/wild-last-boss-fan-ui/releases/download/lantern-garden-grid-v0.2.0/brajesh31-dev-wild-last-boss-lantern-garden-grid-0.2.0.tgz). Compare SHA-256 against [GitHub archive inventory](../docs/STAGING-GITHUB.md), then locally install the downloaded archive with scripts disabled. Existing audited type-only declarations are included, no new declarations, HTML or artwork. The independently public GitHub Packages version may require registry authentication. Public npm remains unsubmitted.
