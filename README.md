# Swerl releases

This is the **public download repository** for Swerl Desktop. It carries no application source code: it
holds only the signed installer, its checksums, its software bill of materials (SBOM), and its build
provenance attestation, copied here by the private build pipeline after that pipeline has signed, install
-smoke-tested, attested, and name-scanned the release (ADR 0760).

The desktop app's auto-updater points at this repository's GitHub Releases, so a private source repository
never has to be exposed to make updates available (this is the objection ADR 0664 raised against using
GitHub Releases as the feed; a releases-only repository removes it).

## What is in a release

| Asset | What it is |
|---|---|
| `Swerl-Desktop-Setup-<version>-x64.exe` | the signed Windows installer |
| `SHA256SUMS.txt` | the SHA-256 checksum of the installer |
| `swerl.cdx.json` | a CycloneDX SBOM of the build inputs |
| `*.sigstore.json` | the build-provenance attestation bundle |

## How this repository is protected

This repository carries the same delivery safeguards as the build repository (owner request, 2026-12-25):

- `main` is protected; the `verify-release` check is required.
- `v*` tags are protected.
- every GitHub Actions `uses:` is pinned to a 40-character commit SHA (`pin-lint`).
- Dependabot watches the GitHub Actions used here.
- secret scanning and push protection are on.
- `CODEOWNERS` requires owner review; `SECURITY.md` states how to report a vulnerability.

The protection rules that are GitHub settings rather than files are listed in `docs/PROTECTION.md`.

## How a release gets here

Releases are published to this repository directly by the maintainers. An automated copy from the private
build pipeline is planned and is not turned on yet.
