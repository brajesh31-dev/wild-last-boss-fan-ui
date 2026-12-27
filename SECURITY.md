# Security policy

## Supported code

Version 0.1.x is the current original-source demonstration. The illustrated project has no runtime dependencies, no accounts, no backend and no real-world investigation functions. Browser data is local; exported files contain only the user-entered fictional sample data. Do not enter personal or confidential information.

## Reporting vulnerabilities

For a suspected security problem, use GitHub's private vulnerability reporting if enabled for this repository. Otherwise contact the repository owner through a private channel. Do not publish exploit details in a public issue. Include the affected component, exact browser/version, steps and expected behavior; omit real personal data or secrets.

## Security checks

Run `node tools/verify-security.cjs` to validate private manifests, production-dependency absence, forbidden runtime network/script primitives, local script references and the locked browser test dependency. This is a focused static check, not a complete audit. A new runtime dependency requires security review; do not bypass the zero-dependency gate. GitHub Actions dependencies are pinned. Keep GitHub dependency alerts and automatic security updates enabled; this project does not include configuration suppressing Dependabot pull requests. Retain the platform’s security protections and review genuine service-proposed updates promptly. Maintain a single permanent main branch for ordinary owner changes, without manually creating extra branches merely to increase history. A genuine security update may require a service-created review branch or pull request; prioritize remediation and review instead of suppressing it. Read-only scheduled advisory audits and manual security reviews complement these protections. For a genuine advisory, validate the proposed patched locked dependency or action pin, run the suite, and integrate the substantive fix after owner review. See [GitHub’s Dependabot options](https://docs.github.com/en/code-security/reference/supply-chain-security/dependabot-options-reference).

The historical neutral release verifier rejects original WebP fan art and verifies the intended registry configuration, local archive install and private publication guard. Manual publish workflows require explicit typed confirmation and package scope on main, use short-lived job-scoped credentials, target only GitHub Packages or a GitHub Release, and never store tokens. The illustrated manifests remain private; code-only publishable manifests exist only in verified temporary staging. No workflow automatically publishes a registry package or release.


## Reporting project-specific issues

Report a failing source contract, a gallery path disclosure, unescaped user text, incorrect blob download handling or a release archive that still contains fan art through GitHub private vulnerability reporting if available; otherwise do not paste secrets into issues. Include the affected component slug, exact reproducible browser actions, expected and observed output, viewport and version. Local storage is not a secure vault; these controls use artificial atlas records only.


Historical v0.1.0: 32 public -code versions and one release with 34 explicit assets (32 archives plus integrity documents), neutral HTML/SVG edition, preserved. Verified strict GitHub v0.2.0 uses 29 eligible exact original JS/CSS controls plus umbrella with reviewed existing generic type-only declarations, approved code-focused docs/license/metadata. Constellation Curator held fixed CSS WebP/named JS; Librarian Roll held named runtime. Desk Constellation generic host options must be neutral, no named source HTML values in candidate. New unsuffixed identities @brajesh31-dev/wild-last-boss-<slug> and @brajesh31-dev/wild-last-boss-fan-ui. Three forms (GitHub organization, personal npm, organization npm), 30 each, 90 verified offline variants (60 offline npm forms, staging deferred). New strict excludes all HTML/art/neutral replacements/examples/new declarations/protected names/media/audio/tools/dependencies. Original private illustrated manifests and source/art remain; do not rewrite to force eligibility. New GitHub package versions and named releases verified separately. Exact allowed tar paths, manifest identity/export, actual source byte and installed response match, digest. Historical publisher not invoked. Local payload interception only, no downloads in new tests. [Privacy](PRIVACY.md), [Packages](docs/packages.md).
