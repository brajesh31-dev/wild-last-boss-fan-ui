# Maintenance and version-change guide

This repository prioritizes genuine independent interactions, explicit file-level history and a single main branch. A maintainer should be able to identify what changed in a component, run its exact local scenario, and know whether a package or Pages artifact was actually produced. Routine maintenance should not introduce extra branches, meaningless changes, additional packages, or unrelated UI churn.

## Routine checks

The read-only security workflow runs on a scheduled basis and can be triggered manually. It checks the source dependency policy and the advisory status of the locked browser-test runtime. Retain dependency alerts and automatic security updates; there is no project configuration suppressing Dependabot pull requests. Ordinary owner work uses the sole permanent main branch, without manually generating extra branches. If the service opens a real dependency or security-update pull request, investigate and test that fix rather than disabling protection. Review substantive changes and integrate them after owner review, then remove any temporary service branch only once it is no longer needed and safe to remove.

Static checks are useful on every meaningful code change:
- Verify the component contract and declared files.
- Verify zero runtime dependencies, private illustrated manifests and local-only runtime.
- Execute targeted component scenario and its embedding example.
- Audit locked development dependencies when changing the browser runtime.
- Run the full browser/embedding suite before a release or when a shared/gallery behavior changes.
- Verify offline archives and exact code-only staged candidates if manifest or package file structure changes.

A read-only audit result of zero vulnerabilities is point-in-time evidence, not a guarantee. When a new advisory appears, identify whether it affects production code, development-only tooling, GitHub Actions, or an underlying browser. If the locked tool version is affected, review a patched version and its lock integrity. Test the exact patched runtime where available; if network restrictions prevent local browser installation, report the limitation and verify CI rather than assuming an older browser is equivalent.

## Updating a component

Start with the component README, USAGE and API reference. For example, if the behavior of the constellation-curator changes, its JS owns the five-slot assignment array, selected archivist, direction and cloned undo history. Changing the uniqueness constraint requires tests for rejected duplicates, completion and undo. It also requires updating the documentation and contract if controls or data fields change. A CSS-only visual correction should not modify unrelated logic.

One genuine file per commit means:
1. Update the relevant JS, HTML or CSS file and commit that path with a descriptive message.
2. Update the scenario test in its own commit.
3. Update actual usage/API documentation and contract in their own commits if needed.
4. Update package manifests only when package contents or version actually changes.
5. Run the targeted and full suite at suitable checkpoints.

Do not add a repeated identical file to count a commit or make a meaningless comment change. The history rule is about clear separately reviewable improvements, not quantity inflation.

## Updating the gallery catalog

The original 31 component IDs are stable link paths and package names. The gallery catalog in gallery.js uses those IDs to construct thumbnail, standalone and iframe references. The umbrella package files list declares which folders are included. Component contracts identify their own independent entrypoints. The root gallery test expects a count and specific search results. The static artifact builder expects exact index, art and example counts.

If adding or removing a component as an approved scope change, update all relevant counts and catalog lists alongside its real files. Do not simply change a number. Verify:
- each component has a working index and distinct art;
- per-component manifest and umbrella files;
- README catalog entry and guide links;
- independent test module with actual assertions;
- expected category count/search;
- static artifact entrypoint and image counts;
- offline archive count and exact code-only candidate count.

Removing a component is potentially consequential for existing links and packages. Prefer a documented deprecation or migration strategy rather than deleting a public resource without owner direction.

## Art and source-rights maintenance

Keep original generated fan-inspired images and their rights notices. Do not add official screenshots, logos, copyrighted frames or recordings. If refreshing illustration, ensure the output matches the intended scene and is genuinely distinct. Verify SHA256 uniqueness and image decoding. The hero asset's five-column sprite arrangement must remain aligned with archivists. Other visuals often use decorative CSS background images; changes can affect cropping or shape. Inspect actual screenshots after replacing art.

Historical neutral v0.1.0 archives and -code versions preserved. Strict v0.2.0 omits all HTML/art/neutral replacements/examples/new declarations/media. Held Curator and Librarian Roll. Exact allowed files and original bytes plus actual installed response evidence; no source fallback. Do not claim MIT transfers rights to fan imagery or anime IP.

## Versioning and published package integrity

A published version should be immutable. If functionality, manifest contents or documentation change after an actual package has been published, choose a new version after owner review. The publisher checks integrity and refuses a different archive at an existing package/version. A package version may differ from the source repository's newest commit if no release was authorized; do not imply they always match.

The current root and component manifests share a version. Exact release preparation asserts that version consistency. If migrating to independent package versions, redesign preparation validation and release manifests explicitly. Release tags and GitHub Packages operations should be performed only via the approved manual workflows. They are not automatically invoked by a commit. See Release runbook.

## Failure triage and reporting

When a run fails, record the exact failure and environment. A failed offline install often means a manifest path is wrong or a required file was omitted. A browser failure can be a selector mismatch, incorrect native input handling, missing image asset or real state regression. A registry lookup failure may mean authentication, visibility, rate limit or temporary connectivity. Do not bypass tests or retry a publish blindly.

For the Pages result, verify the final run and gallery at the intended SHA, including actual interaction. For registry publication, verify names/version/integrity. For a release, verify explicit attachments and release tag. Report completed and pending items separately. Keep exact status truthful; a local successful archive is not a public registry package.

See [security threat model](threat-model.md) and [contributor testing](contributor-testing.md).


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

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
