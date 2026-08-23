# Changelog

All notable changes to this project are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

Add new entries here as they're merged, then rename this section when the release is ready.

## [1.1.0] - 2026-08-23

### Added

- A toolbar badge showing how many tracked shows have a recently aired episode
- A Settings option to choose the "recently aired" window (7, 14, 30, 60, or 90 days), replacing the fixed 30-day window
- A link from each show's name to its TVmaze page
- A thumbnail poster image on each show row, falling back to the status icon when a show has no image

### Changed

- Each show's episode line is now split into separate title, channel, and date lines, so each piece of information can be scanned rather than parsed out of a run-on sentence
- Fonts are now self-hosted in the extension instead of loaded externally

## [1.0.1] - 2026-08-19

### Added

- Firefox support, using a separate import window shared with Chrome/Edge for a consistent experience across browsers
- The required Firefox data-collection disclosure
- An `npm run package` step that produces a source-code archive for store submissions

### Fixed

- An AMO-flagged `innerHTML` usage

## [1.0.0] - 2026-08-19

Initial release.

### Added

- Status Board — shows grouped into Aired recently, Coming up, On hiatus, and No upcoming episode
- Search — search the TVmaze database to add shows by title
- Background refresh — show data updates automatically every four hours
- Sort — order tracked shows by title or air date, ascending or descending
- Import and export — back up tracked shows to a JSON file, or restore them on another browser
- Remove — remove a show from the list at any time, with a confirmation prompt first
- Light and dark mode — switch anytime from Settings, following the system preference until set explicitly
