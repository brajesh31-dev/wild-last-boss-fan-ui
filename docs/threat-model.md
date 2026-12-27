# Security threat model and actual verification limits

This document describes the boundaries of the original fictional browser-only UI and the release workflows. It is a practical threat model, not an independent professional penetration test, assurance report or guarantee. Security behavior changes over time as browsers and dependencies change, so maintainers should continue read-only audits and evaluate new features explicitly.

## Assets requiring protection

The main application distributes source code, demonstrations and original fan-inspired illustrations. Important assets include:
- the integrity of the independent HTML/CSS/JS interactions, scenario tests and release artifacts;
- the owner’s GitHub repository, release and package credentials;
- correctness of the code-only packaging boundary so fan WebPs do not become explicit registry/release assets;
- user-entered sample values in a current browser session;
- the single-main-branch history and reproducibility of a verified release.

The application does not provide a secure storage system for personal data. Users must not enter actual personal records, passwords, confidential documents, identifiers or other sensitive information. Even purely local browser values may be visible to other scripts or browser extensions under applicable browser permissions, to anyone with access to the tab, or in downloaded files.

## Trust boundaries

The root gallery and standalone app are static files served by a web origin or loaded from disk. One component’s JS closure holds data for that instance. The host origin controls what code and assets are served. The embed example is an ordinary iframe, not a sandboxed trust boundary for untrusted applications. The gallery can access same-origin content for sizing. A host that embeds externally must apply its own browser security policy and avoid assuming a cross-origin messaging contract.

The component code accepts input values via native form controls and turns them into DOM text, numeric values, style attributes or known SVG geometry. Those inputs are untrusted, even when they are fictional. Current render helpers create known elements with textContent instead of inserting arbitrary HTML. User-generated data in a journal remains local until explicitly exported as a Blob download. The app does not receive remote messages, perform server requests, or upload records.

The package/release layer is a separate trust boundary. Illustrated manifests are private, and the historical neutral staging tool copies approved source into temporary output, replacing original images with neutral placeholders. Publishable stage manifests are distinct packages and become publishable only in temporary storage. Manual publication workflows run with limited GitHub permissions and use a short-lived job token; normal static verification is read-only.

## Threats and mitigations

| Threat | Current mitigation | Remaining limitation |
| --- | --- | --- |
| User-entered script injection through captions, labels or notes | Runtime renders plain text through DOM nodes; static check flags selected eval/HTML-writing sinks. | Static scans are incomplete; future code changes require manual review and tests. |
| Unintended network requests or real tracking | No runtime dependencies, telemetry, fetch/XHR/WebSocket patterns or service integration in the shipped controls. | Hosting infrastructure, browser extensions and the browser itself are outside the component code’s control. |
| Invalid local state such as duplicate assignments or overlapping intervals | Explicit hero uniqueness checks, interval validation and independent interaction assertions. | Other components intentionally have simpler semantics; not a general validation library. |
| Unintentional package publication | Private illustrated manifests, separate temporary code-only candidates and typed manual workflows. | An authorized repository user could alter code/workflows; review final main commit and permissions. |
| Leaked registry credentials | Job-scoped token, temporary config referencing environment value, cleanup trap; no stored token in source. | External account or workflow configuration can still be compromised; avoid printing secrets and rotate compromised credentials. |
| Tampered code-only archive | Expected names/versions, exact manifest checks, SHA256/SHA512 checks, no original WebP assets, offline install and staged browser suites. | Checks establish local consistency, not a signed provenance system or protection from malicious trusted maintainer changes. |
| Existing version overwritten | Publisher checks registry integrity, skips identical version, refuses differing existing version, stops on uncertain lookup. | Partial multi-package publication can occur if a later package fails; reconcile actual registry state before retry. |
| Stale/dependency advisory | Locked integrity metadata, scheduled read-only audit, pinned Actions, manual reviewed upgrades. | Advisories can appear after a successful audit; zero findings is point-in-time. |
| Unwanted manual branches | One permanent main branch for ordinary owner work; read-only security audit supplements dependency alerts and automatic security updates. | Genuine service-proposed update pull requests can introduce temporary review branches; prioritize security review and integration, never suppress alerts or automated security fixes to enforce a branch count. |
| Artwork rights leakage | Historical neutral assets preserved; strict excludes all artwork and HTML and holds fixed named/art runtime. Exact original code allowlist. | GitHub automatically exposes repository source archives for releases; they may contain already-public repository art and are not code-only attachments. |

## Input validation scope

The app validates constraints that are meaningful to each fictional control:
- the hero rejects duplicate star assignment;
- interval planners reject blank, reversed or overlapping same-day windows;
- integer calculators validate bounded integer inputs;
- selected-tag and sequence models avoid duplicates;
- queue actions and counters disable invalid operations;
- journal exports use text records and do not interpret user strings as HTML.

Not all controls share the same constraints. Decorative previews may intentionally display blank text, while a poster requires title/subtitle for a ready summary. The JSON contracts and component guides explain actual behavior. Do not assume the browser’s HTML attributes alone provide security for a future server; server-side validation would be required in any new server architecture.

## What the verification actually covers

The security checker inspects 32 production manifests for private status, zero production dependencies, absence of automatic package lifecycle scripts, and selected runtime script/network primitives. The contract checker verifies 31 standalone contracts, declared paths, scenario modules, and distinct WebP hashes including cover. A read-only advisory audit checks the locked development dependencies. At the verified run it returned zero vulnerabilities; future findings are possible.

Historical original and neutral browser suites exercised native local actions, local downloads and image decoding at three widths, with errors and overflow checks. This is functional regression testing. It does not test malicious browser extensions, hostile host origins, arbitrary third-party scripts, all XSS payloads, server infrastructure, account compromise or formal application security compliance. No penetration test, SAST certification or threat-model sign-off by an independent auditor is claimed.

## Incident and change response

For a possible vulnerability, follow SECURITY.md: report privately, include affected component, browser version, reproducible fictional steps and the expected/observed behavior. Avoid disclosing real private data or exploit details publicly. For dependency advisories, inspect the locked version and affected scope, review the patched version/integrity, test, then make the minimal meaningful changes on main.

If a credential is suspected compromised, do not paste it into an issue. The owner should revoke/rotate it in the corresponding service and review recent activity. The local tools do not need or store such credentials. Before resuming a failed registry action, query actual package versions and integrity; before recreating a release inspect existing tags/assets. Never treat a failed tool exit as proof that no external effect occurred.

See Release runbook, Maintenance and the per-component API references for state boundaries.


## Atlas-specific application

### Constellation Curator

Assign each of five archivists a unique star and connect their five stars into a constellation route. Undo edits and validate completeness. Select first illustrated archivist and assign Lyra; select second archivist, try Lyra and observe the rejection; assign Vela instead; assign Carina, Cygnus, Draco to the other three; check, reverse and undo. The SVG shows a polyline and the summary reaches 5/5 STARS · FORWARD after undo. An occupied star rejects assignment without mutating the route; incomplete validation does not change assignments. For the implementation contract refer to the [component API](../constellation-curator/API.md) and [standalone example](../constellation-curator/example.html).

### Atlas Bookmarks

Create numbered paper ribbon bookmarks with labels; duplicate pages are rejected and results sorted numerically. Add page 12 twice; change page to 2 and add, then remove page 2. One ribbon remains and page 2 precedes page 12 while present. Blank labels, fractions, out-of-range and duplicate pages reject without adding. For the implementation contract refer to the [component API](../atlas-bookmarks/API.md) and [standalone example](../atlas-bookmarks/example.html).

### Origami Star

Explore a purely decorative symmetric star silhouette with point count, inner radius and rotation controls. Choose eight points and rotate 40 degrees. The polygon has 16 alternating vertices and the summary updates. The slider bounds prevent zero radii or invalid counts. For the implementation contract refer to the [component API](../origami-star/API.md) and [standalone example](../origami-star/example.html).

### Desk Constellation

Assign fictional scholars to four desks uniquely; moving a scholar frees their prior desk without losing others. Seat first neutral host choice North, reject second North, seat second East, move first South. Two scholars remain seated, North becomes empty. A destination occupied by another scholar rejects before old position is cleared. For the implementation contract refer to the [component API](../desk-constellation/API.md) and [standalone example](../desk-constellation/example.html).

### Ink Mixture

Interpolate between two decorative RGB ink colors with variable blend ratio. Choose black and white and blend 25%, then 100%. Hex output is #404040, then #ffffff. Endpoints equal their chosen color; fractional channels round to integers. For the implementation contract refer to the [component API](../ink-mixture/API.md) and [standalone example](../ink-mixture/example.html).

### Moon Phase Dial

Select eight illustrative moon silhouettes and independently adjust decorative scale. This is a diagram of labels, not real date forecasting. Select step 4 and scale 90. Full is displayed and circle radius equals 90. This is decorative art, never an astronomical ephemeris or real date estimate. For the implementation contract refer to the [component API](../moon-phase-dial/API.md) and [standalone example](../moon-phase-dial/example.html).

### Night Garden Gradient

Preview a three-stop decorative gradient using personal colors, angle and movable midpoint. Set 120 degrees and midpoint 70%; inspect the preview and summary. Summary and preview contain matching angle and midpoint; existing optional CSS payload definition separate. Stop stays between 10 and 90; color input sanitizes hex. For the implementation contract refer to the [component API](../night-garden-gradient/API.md) and [standalone example](../night-garden-gradient/example.html).


Historical v0.1.0: 32 public -code versions and one release with 34 explicit assets (32 archives plus integrity documents), neutral HTML/SVG edition, preserved. Verified strict GitHub v0.2.0 uses 29 eligible exact original JS/CSS controls plus umbrella with reviewed existing generic type-only declarations, approved code-focused docs/license/metadata. Constellation Curator held fixed CSS WebP/named JS; Librarian Roll held named runtime. Desk Constellation generic host options must be neutral, no named source HTML values in candidate. New unsuffixed identities @brajesh31-dev/wild-last-boss-<slug> and @brajesh31-dev/wild-last-boss-fan-ui. Three forms (GitHub organization, personal npm, organization npm), 30 each, 90 verified offline variants (60 offline npm forms, staging deferred). New strict excludes all HTML/art/neutral replacements/examples/new declarations/protected names/media/audio/tools/dependencies. Original private illustrated manifests and source/art remain; do not rewrite to force eligibility. New GitHub package versions and named releases verified separately. Actual installed response bytes, paths and archive digest; no source fallback. New browser checks intercept Blob data without generating files. No actual records, finance, navigation, health, booking or communication.
