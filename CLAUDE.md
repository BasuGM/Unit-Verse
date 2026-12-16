# UnitVerse

Static Next.js export. No backend, accounts, or conversion API.

The homepage is a category directory. Search may navigate and may attach a typed value to a link. It must not calculate or show converted results. A category page shows every compatible unit at once. Editing any field replaces the canonical value and updates the others. There is no source and destination picker.

Display rounding never becomes the next engine input. A single comma with no decimal point is an ambiguous number and is rejected. Share links are built from converter state, including compound parts and a contextual base. `unitverse:preferences:v1` and `unitverse:library:v1` stay separate.

`PAGES_BASE_PATH` is empty for local dev, `/Unit-Verse` for the project site, and `.` in the Pages variable means the domain root. Do not enable `cacheComponents` or `partialPrefetching`; static export does not support them.

Shoe sizes, image resolution, import/export, unit visibility, a density toggle, drag-and-drop, and a PWA are out of scope.
