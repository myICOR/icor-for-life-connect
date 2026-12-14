# Changelog

All notable changes to ICOR Connect. Versions follow [Semantic Versioning](https://semver.org/).

## [2.0.3] - 2026-12-14

- Connect respects your choice of key storage across devices. If the selected keychain is unavailable, moving keys stops and explains what to check.

## [2.0.2] - 2026-12-09

- **Your plan shows in "Connected as …" and stays current.** ICOR Connect asks myICOR for your profile once each session, also when it already knows your name, so your plan (Free, Monthly, Inner Circle) appears after you sign in and changes when you upgrade.

## [2.0.1] - 2026-12-08

- ICOR kit 1.15.0: clean for the directory's source and CSS scan (Obsidian's createEl, no unnecessary type assertions, no text-decoration-color, clip-path, column-gap or :has in the settings look); nothing behaves differently
- The build makes main.js from the repository's own files (the ICOR kit lives in src/icor-kit.js), so the directory's build check passes
- Its own styles use no all, no important flag and no multi-value text-decoration; nothing looks different
- README: What it touches names the browser opener (macOS) and the local sign-in listener

## [2.0.0] - 2026-12-08

- **The ICOR for Life 3.0 launch version.** Connect is rebuilt for the ICOR kit and the INKLINERL design, and works with inline objects in every note and the Context sidebar across the suite. Nothing in your notes, settings or data changes.

## [1.0.1] - 2026-11-30

### Changed
- The README has a section on the ICOR for Life suite: what each plugin does, where to get it, and that they work best together.
- The description starts with what you do with it, as the Obsidian Community directory asks.
- An older Obsidian is only offered versions that can still be downloaded.

## [1.0.0] - 2026-11-30

The first public release under the PolyForm Shield License 1.0.0 (see `LICENSE`).

ICOR Connect brings your app.myicor.com account into your vault: ICOR Journey and Growth Assignment dashboards, knowledge-base search, reflections synced as notes you own, and myICOR context for Claude sessions. Part of the ICOR for Life suite.

Versions before 1.0.0 were published under earlier licences and stay under them: the MIT License from 0.16.0, and the ICOR for Life Source-Available License (Code) v1.0 before that. Their history is not part of this repository.

### Thanks

Fixes and features contributed from outside before 1.0.0 are part of this release and keep their MIT notice in `NOTICE-mit.md`:

- Ian Slattery (@ipslatte): two fixes (#2, #4).
