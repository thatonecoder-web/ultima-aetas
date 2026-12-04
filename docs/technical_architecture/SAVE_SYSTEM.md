# Save System
**Status:** Prototype design; not implemented.

## Purpose
Preserve supported single-player state so the player can resume after leaving the browser.

## Initial storage
Use browser local storage for the first small prototype save, behind a persistence module. Keep the interface replaceable so later storage changes do not affect game systems.

## Save envelope
Include a schema version, game build identifier, timestamp, player state, required scene state, and simulation clock. Do not serialize renderer objects, DOM references, event handlers, or transient animation state.

## Reliability
- Validate data before loading it into active state.
- Handle missing, malformed, or unsupported saves with a clear message.
- Never overwrite a valid save with a failed or partial serialization.
- Keep a previous valid snapshot where practical.
- Treat local storage as device-local, not cloud backup.

## Versioning
When the format changes, migrate supported older versions or reject them safely. Do not guess missing values that could corrupt state.

## Acceptance tests
Create a save, reload the page, and verify state continuity. Also test empty storage, malformed data, and an unknown schema version.

Multiple slots, autosave policy, export/import, and cloud synchronization are later decisions.
