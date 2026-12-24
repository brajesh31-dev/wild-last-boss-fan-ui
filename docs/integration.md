# Packaging and registry integration: illustrated source versus code-only distribution

There are two distinct delivery formats. The illustrated source and local archives contain original fan-inspired WebP images and have private package manifests to guard against accidental registry publication. The separate code-only candidates contain original software and neutral SVG placeholders, with distinct -code package names and explicit GitHub Packages registry configuration. These formats have different artwork contents and rights. Do not conflate a local tarball with a published registry version.

## Illustrated standalone archive

Every component has its own manifest, with no production dependency. To pack a single folder from a local checkout:

```sh
cd constellation-curator
npm_config_offline=true npm_config_audit=false npm_config_fund=false \
  npm_config_update_notifier=false \
  npm pack --offline --ignore-scripts --no-audit --no-fund
```

The example filename is brajesh31-dev-wild-last-boss-constellation-curator-0.1.0.tgz. In a different consuming project, install that actual local tarball:

```sh
npm install --offline --ignore-scripts --no-audit --no-fund \
  /local/path/brajesh31-dev-wild-last-boss-constellation-curator-0.1.0.tgz
```

The --offline flag instructs npm not to reach the registry for missing resources. The application has no runtime dependencies, so the archive itself contains everything for its independent UI. --ignore-scripts prevents lifecycle scripts. Audit, fund and update notifications are disabled for the offline install to avoid unnecessary requests. This local pack and install does not publish anything.

The archive contains index.html, component CSS/JS, its art, README, LICENSE, USAGE, API reference, component.json, executable example and its scenario module. The package manifest lists the files. Verify the installed location under node_modules/@brajesh31-dev/wild-last-boss-constellation-curator. To integrate it in a static host, copy the permitted component folder to a public directory you explicitly control. Do not serve arbitrary node_modules paths to the web.

## Umbrella archive

From the repository root, use the same offline pack command. The umbrella archive filename is brajesh31-dev-wild-last-boss-fan-ui-0.1.0.tgz. It includes the root gallery and 31 independent component folders along with root documents and relevant source verification tools. It does not automatically install the 31 named component packages as separate npm dependencies: their folders are already included.

When choosing the umbrella, consider whether you need the full gallery or a single control. The standalone package is sufficient for one reference pattern and avoids copying the rest of the gallery. The local verification script checks all 32 archives separately in temporary directories.

```sh
bash tools/verify-pack.sh
```

This command creates a new local npm cache, packs individual targets, installs into clean directories, verifies manifest and file presence, and removes temporary data afterward. It does not test a remote registry version.

## Code-only candidate

The private dry-run candidate is created by:

```sh
bash tools/verify-code-release.sh
```

The staging tool copies approved software files, excludes WebPs, creates neutral SVG replacements, rewrites art references, and changes package names to include -code. The repository's illustrated manifests remain private. The dry-run candidate remains private too, explicitly declaring `publishConfig.registry` as `https://npm.pkg.github.com`. The verifier packs and clean-installs all 32 candidates offline to ensure functionality files and placeholders exist.

The actual publishable archive preparation is separate:

```sh
OUT="$(mktemp -d)"
node tools/prepare-code-archives.cjs "$OUT"
```

The output is `$OUT/staged` and `$OUT/archives`, not a change to your source checkout. The script removes the private guard only from these exact ephemeral candidate manifests, verifies expected names/versions and GitHub registry configuration, packs and installs each exact tarball offline, records SHA256 and SHA512 integrity, and writes packages.json plus SHA256SUMS. It does not require any registry token or perform any publication. Do not commit that staging directory or expose credentials there.

The distinct candidate names are, for example:
- `@brajesh31-dev/wild-last-boss-fan-ui-code` (umbrella)
- `@brajesh31-dev/wild-last-boss-constellation-curator-code` (one component)
- `@brajesh31-dev/wild-last-boss-photo-crop-frame-code` (one component)

The code package keeps original source functionality with substitute neutral art; it is not an official anime package. Underlying names and character IP remain owned by their rights holders.

## Install a verified GitHub Packages version

Only after a specific version is actually published and accessible, configure your consuming project to use GitHub Packages for this scope. You can use a project-local .npmrc with the scope registry and an environment variable for an appropriately authorized token if the package visibility requires it:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

Never hard-code or commit the token. Follow the current GitHub Packages account and authentication guidance for permissions and personal token requirements; the manual publisher workflow itself uses GitHub's short-lived Actions token. A GitHub package may require authentication depending on visibility and account settings.

Then, for the exact version that was independently verified:

```sh
npm install @brajesh31-dev/wild-last-boss-constellation-curator-code@0.1.0 \
  --registry=https://npm.pkg.github.com --ignore-scripts
```

This is a conditional usage example, not a claim the package is already present. If the registry says the package is unavailable, check publication status and access; do not switch to the public npm registry. If necessary use a verified local code-only archive instead.

## Registry publication and integrity

The manual Packages workflow accepts typed confirmation and an explicit scope. It prepares the exact code-only tarballs, verifies their content, runs raw and staged browser scenarios, and only then may invoke the registry publisher. The publisher checks the package/version and its dist.integrity at the GitHub registry. A previously existing identical version is skipped; a differing version is not overwritten. An unexpected lookup failure stops publication rather than blindly creating another version.

GitHub Release is a separate operation. Its explicit assets are code-only tarballs plus checksum/manifest documents. GitHub also automatically offers repository source archives at the tag, which may contain the existing fan art from the public repository. Distinguish those automatic source archives from explicit code-only attachments.

See Release runbook for the operator process and Threat model for credential and artwork boundaries.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select Ruphas and assign Lyra; select Dina, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Manor Lending

Check out and return fictional celestial folios with individual copy capacities and an overdue-free sample ledger. Lend Lyra atlas twice, then return once. The second checkout is rejected and all six copies become available again. Return is rejected at full capacity; checkout rejected at zero stock. For the implementation contract refer to the [component API](../manor-lending/API.md) and [standalone example](../manor-lending/example.html).

### Lantern Contrast

Compare two decorative lantern colors using relative luminance and show a contrast ratio preview. Choose white and black, swap, then make both black. The ratio is 21.00:1 for opposite extremes and 1.00:1 for identical colors. Ratio is symmetric under swapping; same color has minimum contrast. For the implementation contract refer to the [component API](../lantern-contrast/API.md) and [standalone example](../lantern-contrast/example.html).

### Celestial Tea Tray

Place fictional paper cup tokens on a six-slot tray; each design has a two-cup quota. Place Moon in two slots, attempt a third, switch Cloud and place again. Three occupied slots, two Moon and one Cloud; duplicate cap is enforced. Occupied slots release their token; rejected quota consumes no slot. For the implementation contract refer to the [component API](../celestial-tea-tray/API.md) and [standalone example](../celestial-tea-tray/example.html).

### Notice Atelier

Compose three fictional noticeboard cards and set compact or roomy spacing for preview. Pin initial note then Quiet archive, switch Roomy and remove latter. Spacing becomes 18 pixels; note count drops from two to one. At three notes or empty fields, addition rejects without changing card list. For the implementation contract refer to the [component API](../notice-atelier/API.md) and [standalone example](../notice-atelier/example.html).

### Ink Mixture

Interpolate between two decorative RGB ink colors with variable blend ratio. Choose black and white and blend 25%, then 100%. Hex output is #404040, then #ffffff. Endpoints equal their chosen color; fractional channels round to integers. For the implementation contract refer to the [component API](../ink-mixture/API.md) and [standalone example](../ink-mixture/example.html).

### Atlas Exhibit Poster

Compose an original event poster with typography, accent and aspect settings, without publishing anything. Enter Star display, choose Landscape and Teal. Preview title updates and summary reads TEAL · LANDSCAPE. Blank title remains blank; text cannot execute code and no actual publishing occurs. For the implementation contract refer to the [component API](../atlas-exhibit-poster/API.md) and [standalone example](../atlas-exhibit-poster/example.html).

### Atlas Itinerary

Compose a decorative indoor reading itinerary from unique imaginary stations and calculate total minutes. Add Moon desk twice, add Tea nook, then remove last. Duplicate rejected; total rises to 25 then back to 15 minutes. No station may occur twice; undo drops only latest. For the implementation contract refer to the [component API](../atlas-itinerary/API.md) and [standalone example](../atlas-itinerary/example.html).
