# Third-party notices

This website intentionally uses no CDN, analytics SDK, ad SDK or externally
hosted webfont.

- The project described by the site currently uses a Linux-/Ubuntu-based
  engineering foundation. Linux, Ubuntu and associated components remain under
  their respective licences and trademarks.
- GitHub and GitHub Pages are trademarks/services of GitHub, Inc. The project
  is not endorsed by GitHub.
- Microsoft, Windows, Canonical, Ubuntu, Linux, Marvel and Disney names or
  marks, if mentioned for factual compatibility or non-affiliation statements,
  remain with their respective owners.
- `assets/jarvis-core-head.png` and `assets/jarvis-boot-guardian.png` are the
  intended JARVIS project visuals. Their source/provenance record is retained
  privately and must be cleared before release.
- The code-native SVGs under `assets/brand/` and the screenshot under
  `assets/portfolio/` are JARVIS project assets. Their checksums, immediate
  project sources and truth-label requirements are recorded in
  `docs/PRIVATE_ASSET_PROVENANCE.md`; they are not third-party endorsements or
  customer references.
- CSS uses only local system font names; no font file is redistributed.
- `assets/threat-world-map.json` is a simplified derivative of Natural Earth
  1:50m Admin 0 Countries, version 5.1.1. Natural Earth vector and raster data
  are public domain. Source and terms:
  <https://www.naturalearthdata.com/about/terms-of-use/>.
- `data/public-infrastructure-snapshot.json` contains a deterministic,
  privacy-limited sample of connected public RIPE Atlas measurement probes.
  It excludes probe IP addresses and descriptions. RIPE Atlas deliberately
  obfuscates geographic coordinates; the website preserves that limitation.
  Source: <https://atlas.ripe.net/api/v2/probes/>. RIPE Atlas data terms apply;
  commercial use must be reviewed with RIPE NCC before any commercial launch.
- `data/global-threat-snapshot.json` is an aggregated derivative of the SANS
  Internet Storm Center / DShield Recommended Block List. It excludes source
  IP ranges and abuse contacts and retains only country, network label and
  reported-target count. The visualization attributes DShield and does not
  resell the data. Source and feed rules:
  <https://www.dshield.org/feeds_doc.html>.
- Direct JARVIS sensor events may contain country, ASN and coarse two-degree
  coordinates derived locally from the July 2026 DB-IP City Lite and ASN Lite
  MMDB databases. DB-IP Lite is updated monthly and licensed under Creative
  Commons Attribution 4.0 International. The website does not redistribute
  the databases or raw lookup addresses. It publishes only reduced results
  and provides the required attribution:
  [IP Geolocation by DB-IP](https://db-ip.com) —
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

This file is an inventory, not a substitute for the licence notices that must
accompany redistributed third-party software in any future operating-system
release. No operating-system software is distributed by this website.

## Nova browser console

The Nova account includes a browser-side xterm.js terminal (6.0.0,
MIT) and a WebAssembly client built with Go 1.27.4 and Go modules
golang.org/x/crypto v0.59.0 and golang.org/x/sys v0.50.0 (BSD-style).
The redistributable notices accompany the binary and browser assets
in `assets/nova-console/LICENSE-*.txt`.
