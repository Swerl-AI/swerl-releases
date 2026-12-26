# Security policy

## Reporting a vulnerability

If you believe you have found a security problem in a Swerl Desktop release, please report it privately
through this repository's **Security advisories** (Report a vulnerability), not as a public issue. You will
get an acknowledgement, and a fix or mitigation will be coordinated before any public disclosure.

## Verifying a download

Every release here carries, beside the installer:

- `SHA256SUMS.txt` — check it with `sha256sum -c SHA256SUMS.txt`.
- `swerl.cdx.json` — a CycloneDX software bill of materials of the build inputs.
- a `*.sigstore.json` build-provenance attestation — verify it with
  `gh attestation verify Swerl-Desktop-Setup-<version>-x64.exe --bundle <bundle> --owner <source-owner>`.

The installer is Authenticode-signed; Windows shows the publisher before it runs. A download that fails any
of these checks should not be trusted.
