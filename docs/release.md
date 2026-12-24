# Code-only release and publication

The illustrated umbrella and component packages are private. Never publish these to a registry. Ordinary code-only staging creates a private guarded candidate with neutral SVG placeholders, excludes fan artwork, and retains underlying anime IP exclusions.

## Local verification

`bash tools/verify-code-release.sh` stages and installs all 32 private code-only packages explicitly offline. `node tools/prepare-code-archives.cjs /tmp/empty-release-dir` separately prepares the exact 32 publishable code-only archives in an explicitly empty temporary output directory. It removes the private flag only from those staged manifests, verifies package names and GitHub-only registry configuration, packs and installs each exact tarball offline, verifies content and writes SHA256SUMS and packages.json (SHA256 and SHA512 integrity). It does not authenticate or publish. Each package uses a distinct -code name; the umbrella is @brajesh31-dev/wild-last-boss-fan-ui-code.

The staged UI can be tested with COMPONENT_ROOT, GALLERY_ROOT and EXAMPLE_ROOT pointing to the staged directory; the same native browser scenarios and embedding checks run against the neutral placeholders.

## GitHub Release

After owner approval, run the manual **Publish verified code-only GitHub Release** workflow on main with confirmation `release-code-only`. It verifies source contracts, security, locked browser tests, illustrated archives, exact code-only archive preparation and staged interactions before using the job-scoped GitHub token to create a new version tag/release and attach all 32 code-only tarballs plus checksums and the manifest. It refuses to overwrite an existing release. GitHub automatically provides source ZIP/tar archives of the tagged public repository, which may still contain the existing fan artwork; the explicitly prepared release attachments are the code-only deliverables and do not include that artwork.

## GitHub Packages

Only after owner approval of package scope and account/billing/visibility, run **Publish verified code-only GitHub Packages** on main with confirmation `publish-github-packages` and scope umbrella-only, components-only, or all-code-only. The same verification gate runs, then the script verifies candidate integrity and checks that a package/version is absent. An existing matching version is skipped idempotently; differing versions or authentication/network failure stop publication without overwrite. The publisher is confined to GitHub Actions workflow_dispatch on main with an explicit confirmation and scope. It uses only https://npm.pkg.github.com; the temporary npm config references the short-lived action token, is deleted after the step, and never stores credentials in source. Registry verification checks integrity after each version. Visibility and billing remain account-level decisions; this workflow does not set public/private visibility or publish to the public npm registry.

Manual workflows are not automatically dispatched. The public illustrated repository is not a registry package. Original code MIT terms do not grant rights to underlying anime IP or fan artwork.

## GitHub Pages

The gated Pages workflow validates source, browser interactions, examples, illustrated and code-only archives before assembling the static gallery. Static artifacts exclude CI browser dependencies.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Celestial Folio Index

Filter eight imaginary sky folios by section, query and a maximum folio number with simultaneous constraints. Select Stars, lower Latest folio to 5, then search lyra. One matching folio, Lyra note, remains. A search mismatch yields zero records without removing the underlying eight. For the implementation contract refer to the [component API](../celestial-folio-index/API.md) and [standalone example](../celestial-folio-index/example.html).

### Folio Sorter

Sort imaginary scrolls by title, age or page length, with ascending/descending and stable tie ordering. Sort by Age and reverse. Vela leads ascending; Lyra leads descending; Amber and Draco tie stably. Equal sort keys keep original order; reversing affects the comparison, not ties. For the implementation contract refer to the [component API](../folio-sorter/API.md) and [standalone example](../folio-sorter/example.html).
