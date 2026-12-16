# UnitVerse

![Node.js 22](https://img.shields.io/badge/Node.js-22-43853D?logo=nodedotjs&logoColor=white)
![Next.js 16](https://img.shields.io/badge/Next.js-16-111827?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F766E?logo=tailwindcss&logoColor=white)
![pnpm 9](https://img.shields.io/badge/pnpm-9-F69220?logo=pnpm&logoColor=white)
[![Next.js CI](https://github.com/BasuGM/Unit-Verse/actions/workflows/nextjs.yml/badge.svg)](https://github.com/BasuGM/Unit-Verse/actions/workflows/nextjs.yml)

**Every equivalent, from one value.** UnitVerse is a static, local-first converter. Open a measurement, edit any unit, and the rest of that category updates from a single canonical quantity.

- **Browse the catalogue.** The homepage is a directory of 33 categories and 295 units. Search can open a category, and it can attach a typed value to the link. It never calculates a result itself.
- **Edit in place.** A category page shows every compatible unit at once. There is no source and destination picker.
- **Keep the maths exact.** Display rounding stays on screen. The next edit still starts from the canonical value, not from a rounded figure.
- **Share the state.** A link carries the current unit or compound parts, and a contextual base when the category needs one.

[Open UnitVerse](https://basugm.github.io/Unit-Verse/)

![UnitVerse homepage in dark theme, with search and cards for length, mass, temperature and the rest of the catalogue](docs/images/hero.jpg)

**Directory.** Pick a category, or search for a unit, a symbol, or a value such as `100 kg`.

## Quick start

Use Node.js 22 or later and pnpm 9.

```sh
pnpm install
pnpm dev
```

Open [UnitVerse in development](http://127.0.0.1:3000). The dev server uses no base path.

Build the static export and preview it:

```sh
pnpm build
PAGES_BASE_PATH=. pnpm preview:pages
```

Open [the static preview](http://127.0.0.1:4173/). `pnpm build` writes the site to `out/`. `PAGES_BASE_PATH=.` serves that export from the domain root. The preview server expects directory indexes because every route ends with a slash.

## Screens

![Length converter with one metre selected, a feet-and-inches compound, and metric and imperial columns](docs/images/converter.jpg)

**Length.** The active field is the only one being edited. Feet and inches are one compound entry, and every other length is derived from the metre.

![Typography converter in light theme, with an 18 pixel base and 1.5 root em selected](docs/images/typography.jpg)

**Typography.** Rem and em share a base size you type. That base is part of the page, and it is part of the share link.

![Reference page listing metric prefixes from quetta down to milli](docs/images/reference.jpg)

**Reference.** Prefixes, unit definitions and the standards behind them stay next to the converter. Filtering the list does not run a conversion.

![Temperature converter on a narrow screen, with 20 degrees Celsius shown as 68 degrees Fahrenheit](docs/images/mobile.jpg)

**Temperature.** Absolute scales do not share a zero, so 20 °C is 68 °F. The same workspace stacks on a phone.

## Stack

| Area | Tools |
| --- | --- |
| Application | Next.js App Router, React 19, static export |
| Language and styling | TypeScript, Tailwind CSS 4, Inter, JetBrains Mono |
| Conversion | decimal.js, native BigInt for radix values, Zod |
| Interface | Radix UI, cmdk, Lucide |
| State on device | Zustand, two separate `localStorage` keys |
| Testing and delivery | ESLint, Vitest, Playwright, pnpm, GitHub Actions, GitHub Pages |

Preferences use `unitverse:preferences:v1`. Pinned categories and recents use `unitverse:library:v1`. Nothing in either store is sent to a server.

## How a value moves

```mermaid
flowchart TD
  directory["Category directory"] -->|"open a category"| workspace["Converter workspace"]
  workspace -->|"edit any field"| parse["Parse the typed text"]
  parse -->|"accepted number"| canonical["One canonical quantity"]
  canonical --> rows["Every other unit in the category"]
  rows -->|"rounded label"| screen["On-screen text"]
  screen -.->|"not reused as input"| canonical
```

An edit replaces the canonical quantity. Formatting, significant digits and grouping change only what is displayed. A single comma with no decimal point is rejected, so `1,000` is not guessed as either one thousand or one.

Compound lengths and the typography base travel with that state:

```mermaid
flowchart LR
  state["Current converter state"] --> query["Query string"]
  query --> address["Address bar"]
  query --> share["Share link"]
  address --> restore["Reload restores the same state"]
  share --> restore
```

A length compound looks like `?compound=ft-in&ft=5&in=10`. A contextual conversion looks like `?unit=rem&value=1.5&base=18`. The share button builds that URL from memory. It does not read whatever the address bar last showed.

```mermaid
flowchart TD
  push["Push to main"] --> ci["Next.js CI"]
  push --> pages["Pages workflow"]
  ci --> checks["Lint, types and conversion tests"]
  checks --> exportBoth["Export at / and at /Unit-Verse"]
  exportBoth --> smoke["Playwright against the export"]
  pages --> configured["Base path from Pages, or PAGES_BASE_PATH"]
  configured --> artifact["out/ artifact"]
  artifact --> host["GitHub Pages"]
```

## Verification

```sh
pnpm check
```

`pnpm check` runs the type checker, the linter, the conversion tests and a static export. The export uses no base path unless `PAGES_BASE_PATH` is set.

The browser smoke tests need a built `out/` and Chromium:

```sh
pnpm exec playwright install chromium
PAGES_BASE_PATH=/Unit-Verse pnpm build
PAGES_BASE_PATH=/Unit-Verse pnpm smoke
```

Playwright serves only `out/` on loopback. It checks the directory, live editing, an absolute-zero rejection, share links, the command palette, and layout at phone, tablet and desktop widths.

## GitHub Actions and Pages

[Next.js CI](.github/workflows/nextjs.yml) runs on pushes and pull requests to `main`. Each run installs with pnpm, then lints, type-checks, runs the conversion tests, builds, and exercises the export in Chromium. The matrix covers an origin-root export (`PAGES_BASE_PATH=.`) and a project-site export (`PAGES_BASE_PATH=/Unit-Verse`).

[Deploy UnitVerse to Pages](.github/workflows/pages.yml) builds `out/` and deploys it through the `github-pages` environment. It runs on pushes to `main` and can be started manually from that branch. The base path comes from the repository’s Pages configuration. Set the repository variable `PAGES_BASE_PATH` to override it. A value of `.` publishes at the domain root; when neither the variable nor Pages supplies a path, the workflow uses `/Unit-Verse`.

The repository’s Pages source is **Settings → Pages → Build and deployment → Source → GitHub Actions**. [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

Preview the project-site export locally with the same path the workflow uses:

```sh
PAGES_BASE_PATH=/Unit-Verse pnpm build
PAGES_BASE_PATH=/Unit-Verse pnpm preview:pages
```

Open [the project-site preview](http://127.0.0.1:4173/Unit-Verse/). Set `PORT` to choose a different preview port.
