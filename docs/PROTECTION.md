# Repository protection (OWNER-ONLY GitHub settings)

These are the protections that are GitHub repository **settings**, not files, so the owner sets them once when the
download repository is created (ADR 0760 item 5). The file-based protections (Dependabot, CODEOWNERS, SECURITY.md, the
`verify-release` and `pin-lint` workflows) are already in this template.

1. **Create the repository** as a public, source-free repository (only releases and these template files).
2. **Protect `main` with a ruleset:** require a pull request, require the `verify-release` and `pin-lint` status
   checks to pass, require review from a code owner, and disallow force-pushes and deletion.
3. **Protect `v*` tags with a ruleset** so only the release automation can create them.
4. **Turn on** secret scanning and push protection, and Dependabot alerts.
5. **Install a GitHub App on this repository only**, with `contents: read and write` (to write releases) and
   `metadata: read`, and store its id and private key as the `SWERL_RELEASES_APP_ID` and
   `SWERL_RELEASES_APP_PRIVATE_KEY` secrets **in the private build repository** (the one that mints the token).
6. **Set the `SWERL_SOURCE_OWNER` repository variable** here to the owner of the private build repository, so
   `verify-release` can check the attestation signer.

Until steps 5 and 6 are done, the build pipeline's mirror job stays inert (it is gated on the releases repository
being configured) and `verify-release` fails closed rather than pass without checking the attestation.
