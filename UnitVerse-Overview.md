# UnitVerse — Project Overview

> **A universe of measurements.**
>
> A premium, universal unit conversion website that presents all equivalent units for a measurement category simultaneously. Choose a category, edit any unit, and see every equivalent value update instantly.

## 1. Product vision

UnitVerse is a lightweight, local-first, static web utility designed for regular everyday use. It should feel like a carefully crafted productivity application inspired by Linear, rather than a generic calculator directory.

The primary differentiator is **one-to-many, bidirectional conversion**: users never need to choose a destination unit. Every supported equivalent unit is available within one converter workspace.

### Non-negotiable requirements

- The homepage is a directory of measurement categories, not a calculator dashboard.
- **No numerical conversion inputs or calculated results on the homepage.** A search field for discovering categories and units is permitted.
- Clicking a category opens its dedicated converter immediately, without another selection step.
- Within a converter, editing any supported unit updates all other applicable units in that category. No source/destination dropdown pair as the primary interaction.
- Prioritize comprehensive and accurate conversions, visual polish, precise spacing, alignment, padding, and mindful border radii.
- Keep the application fully responsive, fast, accessible and usable without an account or backend.
- QA is intentionally basic: confirm the main functionality works and layouts do not break.

## 2. Branding

| Property | Direction |
| --- | --- |
| Project name | UnitVerse |
| Tagline | A universe of measurements. |
| Product description | Every equivalent measurement, in one place. |
| Visual identity | Minimal, technical, calm, precise, Linear-inspired |
| Default appearance | Dark theme; light and system options |
| Suggested repository name | `UnitVerse` |

Use a simple original wordmark and a restrained geometric mark if useful. Do not copy Linear's branding, logo or marketing page layout.

## 3. Design system — mandatory references

Read both supplied files in full before planning or implementation:

1. [`linear-complete-design-reference(1).md`](./linear-complete-design-reference(1).md) — authoritative reference for visual language, colors, surface hierarchy, spacing, borders, radius, component patterns and interaction states.
2. [`linear-fonts-design-tokens(1).md`](./linear-fonts-design-tokens(1).md) — authoritative reference for font families, weights, sizes, line heights, tracking and font features.

Keep these documents alongside this overview in the project root. If Cursor receives them as attachments or in a different folder, locate them and preserve their original contents. Implement a coherent set of semantic CSS tokens based on these files; avoid scattered arbitrary values. Use the supplied design documents as the source of truth, with application-specific adaptations for a dense, functional converter rather than a marketing site. Where the references differ on typography details, favor the dedicated typography document. This overview's explicit product and layout requirements take precedence over illustrative marketing patterns in the reference documents.

### 3.1 Color and surface system

Use the supplied dark palette as the baseline.

| Token / role | Value |
| --- | --- |
| Primary background | `#08090A` |
| Surface level 1 | `#0F1011` |
| Surface level 2 | `#141516` |
| Surface level 3 | `#191A1B` |
| Secondary surface | `#1C1C1F` |
| Tertiary surface | `#232326` |
| Primary text | `#F7F8F8` |
| Secondary text | `#D0D6E0` |
| Muted text | `#8A8F98` |
| Disabled text | `#62666D` |
| Primary border | `#23252A` |
| Secondary border | `#34343A` |
| Divider / line | `#37393A` |
| Accent | `#7170FF` |
| Accent hover / link | `#828FFF` |
| Brand primary button | `#5E6AD2` |
| Error | `#EB5757` |
| Success | `#27A644` |

- Use elevation through subtle changes in surfaces and borders instead of heavy shadows.
- Reserve accent colors for meaningful interactive states, selection, and key actions.
- Establish a carefully balanced light theme using semantic equivalents and accessible contrast; the reference documents primarily specify dark colors, so the light palette is an implementation adaptation, not a supplied Linear token set.
- Avoid gradients, glassmorphism, excessive decoration, category rainbow palettes, and large shadow effects.

### 3.2 Typography

- UI: Inter Variable, followed by the system fallback stack from the reference documents.
- Numerical values and technical content: Berkeley Mono if lawfully available locally; otherwise use a bundled open-source monospace font or system monospace. Do not download proprietary fonts from the reference site. Use tabular numerals and stable numerical alignment.
- Weights: 400 normal, 510 medium, 590 semibold, 680 bold where supported.
- Page heading: approximately 32–36px on desktop; responsive scaling on small screens.
- Section heading: 20–24px where appropriate; card heading: 15–16px.
- Body: 15–16px; UI labels/buttons: 13–14px; supporting text: 12–13px.
- Use the reference tracking, line-height and optical sizing principles; tight headings and comfortable body text.
- Fonts should be bundled locally where feasible; no required runtime font CDN.

### 3.3 Spacing, padding and alignment — high priority

Visual polish is an acceptance requirement, not an optional final pass.

- Use a consistent 4px-based spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px, with larger steps only where needed.
- Suggested page gutters: 24–32px desktop, 20–24px tablet, 16px mobile.
- Category card padding: generally 16–20px; converter panels: 16–24px, adapted to available space.
- Grid gaps: 12–16px; major section gaps: 24–32px. Keep each grouping visually distinct without excessive whitespace.
- Use consistent control heights and align icons, labels, values, symbols, and copy actions to a stable grid.
- Keep numerical fields visually stable as digits change, with no reflow or clipped values.
- Use visually balanced card widths and content-driven responsive heights; avoid unnecessarily tall cards, uneven internal padding or decorative empty areas.
- Header, sidebar/drawer, content and panels must align to common layout guides.

### 3.4 Mindful border radius

The following is a proposed application-specific adaptation of Linear's radius scale. It is a baseline, not a mandate to round every element.

| Component | Suggested radius |
| --- | --- |
| Small controls / icon buttons | 4–6px |
| Standard buttons and inputs | 6px |
| Category cards and converter panels | 8px |
| Dropdowns and popovers | 8px |
| Dialogs | 12px |
| Pills / chips | Full radius only when semantically appropriate |

Avoid excessively rounded cards, arbitrary radius values, pill-shaped form fields, and repeated nested rounded containers. Use shared tokens and maintain coherent inner/outer geometry. Primary buttons may use a pill if appropriate to the reference, but ordinary utility actions should remain compact.

### 3.5 Interaction and accessibility

- Restrained hover/focus/pressed states and subtle 120–200ms transitions where useful.
- Clear focus indicators, semantic buttons and links, labelled inputs, keyboard access and sufficient contrast.
- Respect reduced motion. Avoid animation that delays conversion or navigation.
- Use a consistent Lucide icon set. Keep decorative icons secondary to labels.
- Provide feedback for copy actions and validation without shifting layout or distracting users.

## 4. Information architecture

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home / All measurements | Browse, search and select a measurement category. No numerical converter inputs. |
| `/convert/[category]` | Dedicated converter | Show all supported equivalent units simultaneously, with editable values and contextual reference details. |
| `/favourites` | Favourites | Access pinned measurement categories; selecting a card opens its converter. |
| `/reference` | Reference | Searchable measurement systems, unit definitions, constants and formulas. |
| `/settings` | Settings | Appearance, formatting and personalization. |
| `/about` | About | Concise methodology, data sources, limitations and project details. |

The only essential conversion journey is **Home → Category converter → Edit any value → See all results**. Supporting pages must never be required for ordinary conversions. Prioritize the homepage and converter experience; defer lower-priority supporting features rather than deliver unfinished or placeholder routes.

### 4.1 Global application shell

- Compact sticky header (~48–56px), wordmark, navigation, search trigger, theme switcher, settings access.
- Navigation: All measurements, Favourites, Reference. Provide clear active states and straightforward home/back navigation.
- Global search available through `Cmd/Ctrl + K`; search category names, unit names, symbols and aliases.
- Optional compact, collapsible category sidebar on converter pages if it improves switching between categories. Avoid redundant navigation or a permanent sidebar that sacrifices homepage content width without benefit.
- Mobile navigation uses a compact menu/drawer with accessible controls and predictable dismissal.
- No marketing-first splash page, oversized hero, account controls or promotional banners.

## 5. Homepage — `/`

### Section A — Compact introduction

- Small, purposeful page heading, e.g. “All measurements” or “Every measurement, connected.”
- One short supporting sentence explaining that users select a category to convert its units.
- Keep the directory immediately visible.

### Section B — Discovery toolbar

- Search by category, unit name, symbol or spelling variant.
- Optional category filter controls: All, Everyday, Engineering, Scientific, Digital, Practical, Regional.
- Optional grid/list toggle and compact/comfortable density if useful.
- Search results are navigational, not calculated outputs.

### Section C — Favourites and recent converters

- Show pinned categories and a small recently used section only when populated.
- Keep sections compact; avoid empty placeholder panels.
- Store locally. Clicking an item navigates to the actual converter.

### Section D — Measurement category directory

Group categories under clean headings: Everyday, Engineering & Science, Digital & Computing, Practical, and regional/specialized units where useful.

Each category card contains:

- Consistent icon.
- Category name.
- Representative unit symbols or a short description (e.g. `m · ft · in · km`).
- Subtle navigation affordance and optional favourite action that does not trigger navigation itself.
- Entire card navigates to the corresponding converter on the first click.

**Do not include numerical conversion inputs, sample conversion results, live calculators or a destination selector in these cards.**

Use an adaptive grid: approximately 4–5 columns on wide desktops, 3–4 on regular desktops, 2–3 on tablets and 1–2 on phones as readable card width permits. This is a suggested layout, not a hard breakpoint mandate. Maintain consistent alignment and touch-friendly interaction.

## 6. Dedicated converter — `/convert/[category]`

This is the primary product experience. Each category has a dedicated, shareable route with the same coherent layout, adapted to its unit count and conversion semantics.

### Section A — Context and controls

- Breadcrumb/back link, category icon, title and short description.
- Favourite action and convenient access to other categories.
- Compact toolbar for precision/formatting, reset, copy all and optional share action.
- Display the most recently edited unit as the source without imposing a source selector.

### Section B — All-unit conversion workspace

- Display all supported units for the category together on the same page, not behind individual converter routes, tabs or pagination.
- Every ordinary convertible unit has an editable numerical value, visible name, symbol and copy action.
- Editing any field recalculates all other compatible units immediately.
- Use a compact grid or aligned rows according to available width and number of units. Group by measurement system when helpful (metric, imperial, US customary, scientific, regional).
- Keep common units first; uncommon units should remain available on the same page. For long categories, vertical scrolling is acceptable; “one screen” means one unified workspace, not a requirement to fit hundreds of fields within a single physical viewport.
- Units that need extra parameters must clearly indicate them; do not imply that context-dependent units are directly interchangeable without a reference value.
- Reset to a documented category default. Copy individual values and copy all results with unit symbols.
- Maintain a stable canonical value; do not feed rounded displayed results back into the engine. Use full internal precision where feasible.
- Handle incomplete input, clearing, scientific notation, and domain errors gracefully. Preserve the typed field's raw text while editing; clear or mark dependent results when the source is invalid rather than silently presenting stale values as current.

### Section C — Quick presets and compound input

- Optional category-specific common values (e.g. 1 m, 10 m, 100 m; 0°C, 25°C, 100°C).
- Compound measurements where useful: feet/inches, pounds/ounces, hours/minutes/seconds, degrees/minutes/seconds.
- Compound input should integrate with the same canonical conversion state, not duplicate the engine.

### Section D — Contextual reference

Below the working converter, show useful formulas, unit definitions, exact or approximate conversion constants, measurement-system notes and real-world examples. Show caveats beside relevant results when necessary. This content should not displace the main converter above the fold.

### Section E — Related categories

A small set of relevant links, e.g. Length → Area, Speed, Astronomical distance. Include a clear route back to the directory.

## 7. Measurement catalog

The initial agreed baseline is the following 22 categories. Unit lists are representative rather than exhaustive. Extend them from authoritative definitions and verify each conversion factor. Keep distinct variants explicitly named.

| Category | Example units / support |
| --- | --- |
| Length | nm, µm, mm, cm, m, km, inch, foot, yard, mile, nautical mile |
| Mass | µg, mg, g, kg, metric tonne, ounce, pound, stone, quintal, tola |
| Temperature | Celsius, Fahrenheit, Kelvin, Rankine |
| Area | mm², cm², m², km², sq in, sq ft, sq yd, sq mi, acre, hectare, cent, guntha |
| Volume | µL, mL, L, m³, cubic inch/foot, US and imperial gallons/pints/quarts |
| Speed | m/s, km/h, mph, ft/s, knots |
| Time | ns, µs, ms, seconds, minutes, hours, days, weeks; calendar intervals separately |
| Digital storage | bit, byte, kB, MB, GB, TB, PB, KiB, MiB, GiB, TiB |
| Data transfer | bps, kbps, Mbps, Gbps, B/s, kB/s, MB/s, GB/s |
| Energy | J, kJ, MJ, Wh, kWh, calorie, kcal, BTU, eV |
| Power | W, kW, MW, GW, mechanical hp, metric hp |
| Pressure | Pa, kPa, MPa, bar, mbar, psi, atm, torr |
| Force | N, kN, kgf, lbf, dyne |
| Angle | degree, radian, gradian, revolution, arcminute, arcsecond |
| Frequency | Hz, kHz, MHz, GHz, THz, RPM where appropriate |
| Fuel economy | km/L, L/100 km, US MPG, imperial MPG |
| Torque | N·m, N·cm, lb·ft, lb·in, kgf·m |
| Density | kg/m³, g/cm³, g/mL, lb/ft³ |
| Acceleration | m/s², ft/s², standard gravity |
| Typography | px, pt, in, cm; rem/em with configurable reference size |
| Cooking | mL, L, teaspoon, tablespoon, cup, fluid ounce; distinguish standards |
| Number systems | Binary, octal, decimal, hexadecimal; exact integer/radix handling |

### 7.1 Additional categories — recommended expansion

Aim toward 30–35 categories and 300+ units over time if the catalog can be accurately sourced and maintained; these are proposed breadth targets, not verified counts or a hard MVP quota.

| Category | Example units / notes |
| --- | --- |
| Electrical current | A, mA, µA |
| Voltage | V, mV, kV |
| Electrical resistance | Ω, kΩ, MΩ |
| Capacitance | F, mF, µF, nF, pF |
| Flow rate | L/min, L/s, m³/h, gal/min (explicit gallon standard) |
| Viscosity | Dynamic: Pa·s, cP; kinematic: m²/s, St, cSt. Separate dimensions unless density supplied. |
| Magnetic flux density | T, mT, µT, gauss |
| Radioactivity | Bq, kBq, MBq, Ci |
| Illuminance | lux, foot-candle |
| Astronomical distance | AU, light-year, parsec; may share the length registry |
| Shoe sizing | UK/US/EU, approximate chart mappings only; demographic/brand variation and limitations must be explicit. Defer if reliable mapping is unavailable. |
| Image resolution | pixels, physical dimensions, DPI/PPI with reference resolution; not a simple scalar conversion |

### 7.2 Indian and regional units

Include appropriate Indian/regional units such as guntha, cent, ground, bigha, kanal, marla, quintal, and tola; lakh/crore can be supported as numerical display or number-scale equivalents. Clearly distinguish region-specific standards. Never publish a single universal bigha value or assume all local land units have an invariant definition.

## 8. Conversion engine and numerical correctness

Use a centralized, pure TypeScript conversion engine independent of React rendering. Define a typed, data-driven category/unit registry, stable IDs, canonical units, display metadata, aliases, conversion strategy, validity domain, source notes and precision/approximation metadata.

- Linear conversions: canonical value via a factor; prefer exact rational/decimal constants when defined.
- Affine conversions: temperature offsets/scales; separate absolute temperatures from temperature intervals if intervals are supported.
- Reciprocal conversions: fuel consumption versus fuel economy; handle zero, infinity and undefined cases explicitly.
- Contextual conversions: typography, calendar durations, DPI/PPI, and similar values need clearly labelled assumptions or reference inputs.
- Radix conversions: use BigInt or another exact integer strategy for binary/octal/hexadecimal; validate digits and signs. Never route base-N values through floating-point arithmetic unnecessarily.
- Avoid cumulative errors by converting through the canonical representation; round only for display.
- Distinguish decimal/binary storage prefixes, bits/bytes, US/imperial volumes, metric/mechanical horsepower, calorie/BTU variants, and temperature scales.
- Do not treat incompatible dimensions as interchangeable: mass vs weight/force, energy vs torque, power vs energy, dynamic vs kinematic viscosity. Cooking mass-to-volume requires an ingredient density and is not a generic direct conversion.
- Support valid zero and negative values where meaningful; enforce absolute temperature lower bounds and other category-specific domains. Avoid silently clamping or coercing invalid values.
- Gracefully handle large/small values, incomplete inputs, invalid notation and precision limits. Define bounded input length and numerical range to prevent UI freezes.
- Months/years are calendar-dependent unless an explicitly labelled approximation is chosen.
- Source constants from authoritative references such as BIPM SI Brochure, NIST unit guides, exact standards or reliable regional references as applicable. Keep a lightweight provenance record for constants and mark approximations; do not invent citations or claim verification that has not been performed.

## 9. Supporting functionality

### 9.1 Smart search

- Search categories, symbols and aliases with sensible fuzzy matching and US/UK spelling variants (metre/meter, litre/liter, etc.).
- Queries such as `kg`, `psi`, `Mbps`, `acre`, `hp`, and `light year` lead to the correct converter.
- Disambiguate case-sensitive/ambiguous symbols (MB vs Mb, m vs M, etc.) rather than silently selecting an incorrect category.
- `Cmd/Ctrl + K` opens search, arrow keys navigate, Enter opens selected result, Escape dismisses.
- The homepage search is for discovery, not numerical conversion. A value-containing query may optionally prefill the corresponding dedicated converter after navigation, but must not display calculations on the homepage.

### 9.2 Favourites and recent usage

- Save favourite category IDs and recent category visits locally, without login.
- Favourites page is a collection of category links, not a second dashboard of editable converters.
- Optional reordering of favourite cards; defer drag-and-drop if it adds unnecessary complexity.

### 9.3 Shareable conversion URLs

Example: `/convert/length?value=100&unit=cm`.

Validate query parameters against the registry and supported input constraints. Opening a valid link restores the specified converter state; malformed links fall back gracefully. Include contextual parameters when necessary. Use base-path-aware URLs for static hosting.

### 9.4 Number formatting and preferences

- Significant digits and/or decimal-place controls; make their distinction clear.
- International (e.g. 1,234,567), Indian (12,34,567) and scientific notation.
- Optional trailing-zero preference and preferred unit system/order.
- Copy values in a documented, usable format; avoid ambiguity from localized separators. Editable input parsing should not conflict with formatted display.
- Persist theme, formatting, favourites, recent converters and layout choices locally. Prefer a sensible default reset. Optionally remember previous converter values, with URL state taking precedence.

### 9.5 Reference, settings and about

- Reference: SI base/derived units, metric prefixes, metric/imperial/US customary systems, regional units, definitions, formulas, exact vs approximate factors and source links. Link each reference back to its converter.
- Settings: dark/light/system, precision, notation, locale, preferred unit system and optional density/layout preferences. Advanced unit visibility and preference import/export are enhancements; the default converter must still expose all units on one page.
- About: concise product purpose, methodology, standards, approximation caveats and project details. No unnecessary marketing content.

## 10. Responsive requirements

- Design for the actual available content width, not device names alone.
- Directory: compact multi-column cards on desktop, fewer columns at smaller widths; no clipped names or icons.
- Converter: multiple aligned columns or compact rows on desktop; collapse gracefully into one column when necessary. Keep field labels, values, symbols and copy controls accessible.
- Header and navigation remain usable on narrow screens; use drawer or compact controls instead of horizontal overflow.
- Long numbers, large exponents and long unit names must not push controls offscreen. Allow safe truncation only for nonessential labels, never hide critical values without a way to inspect them.
- Ensure readable font sizes, adequate tap targets, no overlapping elements, and consistent page gutters across mobile, tablet and desktop.

## 11. Recommended technical architecture

Use a lightweight static frontend. The following stack is a proposed baseline; justify any substitutions in the Cursor plan rather than introducing unnecessary dependencies.

| Technology | Role |
| --- | --- |
| Next.js App Router | Page structure and static generation |
| React + strict TypeScript | Components and type-safe domain logic |
| Tailwind CSS | Responsive styles and semantic design tokens |
| shadcn/ui | Accessible primitives, styled to match the supplied Linear references rather than default shadcn appearance |
| Lucide | Consistent iconography |
| Zustand | Lightweight preferences, favourites and shared UI state; use local component state for transient input where simpler |
| Decimal.js | Decimal/precision-sensitive calculations as appropriate; BigInt for radix conversions |
| Zod | Validate URL state, persisted preferences and relevant inputs |
| Vitest | Small focused conversion-engine and validation test suite |
| Playwright | Basic functional and responsive smoke checks; no elaborate visual regression infrastructure |
| dnd-kit | Optional only if drag-and-drop becomes necessary |

Suggested modules: `app/` routes, `components/` application shell and UI, `features/converter/` conversion interaction, `lib/units/` category registry and constants, `lib/conversion/` pure engine and formatting, `lib/search/`, `stores/` preferences, `styles/` design tokens. Keep data, conversion logic, UI and persistence concerns separate without overengineering.

### Static deployment

- GitHub Pages compatible, using Next.js static export (`output: 'export'`).
- Pre-generate all known `/convert/[category]` routes via `generateStaticParams` and handle unknown categories cleanly.
- Configure trailing slashes and a configurable base path/asset URLs for project-site deployment. Verify direct route loads, refresh, local navigation and copied links under the repository subpath.
- Keep search-param-dependent client logic compatible with static export (including appropriate Suspense boundaries if required).
- All core conversions run client-side; no server actions, API routes, backend, database or paid services required.
- Bundled assets and fonts; no required runtime external API or font CDN. The initial release works without network requests for calculations once loaded. Installable/offline PWA caching is a separate optional enhancement, not implied by static hosting.
- Add a lightweight GitHub Actions build/deploy workflow if GitHub Pages deployment is in scope for implementation. No assumption that a repository or remote already exists.

## 12. Scope and implementation priorities

### P0 — Core product

- Read both design references and establish tokens, responsive shell and typography.
- Category-only homepage with organized directory and search/navigation.
- Dedicated all-unit converter pages for the baseline 22 categories.
- Central registry and correct conversion engine, including major edge cases.
- Basic editing, copy, reset, clear/error states and precision control.
- Dark-first design, light/system theme support, excellent visual polish and responsive layout.
- Working production static build and basic QA.

### P1 — Useful additions

- Favourites, recent categories, persisted settings and shareable conversion links.
- Full smart search, keyboard shortcuts, locale formatting, compound inputs and quick presets.
- Reference and About pages and supporting unit metadata.
- Additional categories from Section 7.1 as accurately supported. Prioritize electrical, flow and other directly convertible categories before contextual/chart-based tools.

### P2 — Optional enhancements

- Further specialized units, sophisticated contextual converters and shoe-sizing charts.
- Advanced unit visibility, layout density, preference import/export and drag-and-drop.
- Offline/installable PWA if it materially improves utility.

Do not let P1/P2 delay completion or visual polish of P0. P1/P2 are suggested prioritization of earlier proposed features, not a requirement to implement every enhancement in one pass. Do not ship dead links or nonfunctional controls. If a route or feature is deferred, omit its navigation until it works.

## 13. QA — basic, focused, not exhaustive

QA should be a short practical validation pass, not a major engineering workstream. The objective is to ensure core functionality works, conversion logic is sound, and responsive layouts do not break.

### Functional smoke checks

- Verify the homepage contains no conversion inputs or results and each category opens the correct converter.
- Exercise representative conversions in each implemented category, including temperature offsets, reciprocal fuel economy, decimal/binary storage, unit variants and invalid/empty inputs. Use a small set of known reference cases, not exhaustive testing of every permutation.
- Check that editing different fields updates all dependent fields without cumulative rounding or stale values.
- Confirm copy, reset, search, navigation and implemented favourites/settings/share features work.
- Check refresh/persistence and direct converter URLs.
- Run the production build and smoke-test the static output, including base-path routing if configured.

### Responsive and visual smoke checks

- Inspect a representative mobile (e.g. 375px), tablet (e.g. 768px) and desktop (e.g. 1440px) viewport, with a narrow mobile check if needed.
- Ensure no horizontal overflow, overlapping controls, broken cards, clipped values or inaccessible navigation.
- Check the homepage and representative short/long converter categories, dark/light appearance and basic input/focus states.
- Review spacing, padding, alignment, typography, consistent border radii and fidelity to supplied tokens. Fix obvious inconsistencies.
- Use a few Playwright screenshots or manual browser checks where helpful; no screenshot baselines or complex regression system required.

### Explicit QA exclusions

No exhaustive E2E suite, large coverage targets, extensive visual regression infrastructure, elaborate benchmarking or unnecessary test tooling. Do not claim a check passed unless it was actually run; report remaining limitations briefly.

## 14. Out of scope for the initial release

- User accounts, authentication and cloud sync.
- Backend, database, analytics-heavy infrastructure or paid APIs.
- AI/LLM features and live currency conversion (requires an external rate source).
- Advertisements, monetization flows, marketing-heavy landing pages.
- Primary source/destination dropdown workflow.
- Conversion inputs or computed values on the homepage.
- Excessive animations and decorative effects.

## 15. Definition of done

The core implementation is complete when:

1. UnitVerse opens directly to a clean category directory without numerical conversion inputs.
2. One click opens a functional converter presenting every supported compatible unit in a unified workspace.
3. Users can edit any standard conversion value and see accurate corresponding results immediately, then copy or reset values.
4. Implemented units are clearly defined, distinct variants are labelled and unsupported contextual conversions are not misrepresented.
5. The website visibly reflects the supplied Linear references and demonstrates precise spacing, padding, alignment, typography and restrained radius choices.
6. Mobile, tablet and desktop smoke checks pass without obvious layout breakage.
7. Production static export succeeds and core features require no paid services.
8. Implemented functionality and any deferred features are reported honestly.

---

## Appendix — Cursor starter prompt

Paste the following into Cursor in Plan Mode after providing this overview and both design references.

```text
Plan the implementation of UnitVerse, a premium static, local-first unit conversion website.

Read these three documents completely before planning:
- UnitVerse-Overview.md
- linear-complete-design-reference(1).md
- linear-fonts-design-tokens(1).md

Treat the overview as the product requirements and the two Linear files as the official visual/typography references. Inspect the actual workspace and identify existing files or constraints. Do not claim to have read a file that is missing; report any blocker.

Prepare a detailed, practical implementation plan before writing code. Do not implement yet.

The homepage must be a category directory: NO numerical conversion inputs or computed conversion values. Clicking a category must immediately open its dedicated converter, where all compatible units are shown together and editing any unit updates all others. Do not build the traditional source/destination dropdown workflow.

Visual polish is a major priority. Explain how you will translate the supplied Linear design tokens into a coherent semantic design system, including typography, dark/light surfaces, spacing, padding, pixel-precise alignment, consistent input geometry, and mindful border radii. Avoid default-looking shadcn components, excessive rounding, decorative gradients, and wasted space. Describe actual homepage and converter layouts at desktop, tablet and mobile widths.

Cover the complete baseline measurement catalog, centralized conversion engine, accuracy/edge cases, category and unit registry, page structure, search, formatting, static export, GitHub Pages compatibility, and proposed P0/P1/P2 phases. Distinguish verified conversion definitions from approximations and contextual mappings. Identify any proposed features that should be deferred to keep the core experience polished and reliable. Use a lightweight stack; avoid unnecessary dependencies, services and abstraction.

QA should be basic and focused: a small set of conversion accuracy checks, functional smoke tests, production build validation, and basic responsive inspection on mobile, tablet and desktop. Fix obvious functionality and layout issues. Do not propose exhaustive E2E coverage, extensive visual regression systems or excessive QA work.

Return a concrete implementation plan with: assumptions and blockers, architecture and file organization, route/component structure, design tokens and layout decisions, conversion model and catalog coverage, implementation sequence and scope, basic QA acceptance checks, and static deployment approach. Keep the plan actionable and prioritize core functionality, accuracy, visual polish and responsiveness. Wait for approval before coding.
```
