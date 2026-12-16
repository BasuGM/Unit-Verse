# Linear.app — Fonts & Typography Design Tokens

> **Source**: Live extraction from [linear.app](https://linear.app/) production CSS (December 11, 2026).  
> Dedicated typography reference covering font families, weights, size scale, line heights, letter spacing, and observed usage.

---

## Font Families

### Primary (UI / Body / Headings)
```css
"Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif
```

**Token**: `--font-regular`

### Monospace
```css
"Berkeley Mono", ui-monospace, "SF Mono", "Menlo", monospace
```

**Token**: `--font-monospace`

### Serif Display (occasional)
```css
"Tiempos Headline", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif
```

**Token**: `--font-serif-display`

### Emoji
```css
"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Segoe UI", "Twemoji Mozilla", "Noto Color Emoji", "Android Emoji"
```

**Token**: `--font-emoji`

---

## Font Weights

| Token | Value | Usage |
|-------|-------|-------|
| `--font-weight-light` | 300 | Light |
| `--font-weight-normal` | 400 | Body, default |
| `--font-weight-medium` | 510 | Medium emphasis |
| `--font-weight-semibold` | 590 | Headings, strong UI |
| `--font-weight-bold` | 680 | Bold |

**Observed on live site**:
- Hero H1: 590
- H2: 590
- Body: 400
- Links / some buttons: 510
- Nav: 400

---

## Font Size Scale

### Title / Display Sizes
| Token | Value |
|-------|-------|
| `--font-size-title1` | 2.25rem (~36px) |
| `--font-size-title2` | 1.5rem (~24px) |
| `--font-size-title3` | 1.25rem (~20px) |
| `--title-4-size` | 2rem |
| `--title-5-size` | 2.5rem |
| `--title-6-size` | 3rem |
| `--title-7-size` | 3.5rem |
| `--title-8-size` | 4rem |
| `--title-9-size` | 4.5rem |

### Body & UI Sizes
| Token | Value | Approx |
|-------|-------|--------|
| `--font-size-large` / `--font-size-largePlus` | 1.125rem | 18px |
| `--text-large-size` | 1.0625rem | ~17px |
| `--font-size-regular` / `--font-size-regularPlus` | 0.9375rem | 15px |
| `--text-regular-size` | 0.9375rem | 15px |
| `--font-size-small` / `--font-size-smallPlus` | 0.8125rem | 13px |
| `--text-small-size` | 0.875rem | 14px |
| `--font-size-mini` / `--font-size-miniPlus` | 0.75rem | 12px |
| `--text-mini-size` | 0.8125rem | 13px |
| `--font-size-micro` / `--font-size-microPlus` | 0.6875rem | 11px |
| `--text-micro-size` | 0.75rem | 12px |

### Observed Live Samples
| Element | Size | Weight | Line Height | Letter Spacing |
|---------|------|--------|-------------|----------------|
| H1 (Hero) | 44px | 590 | 44px | -0.44px |
| H2 | 32px | 590 | 40px | -0.16px |
| Button | 13px | 400 | 19.5px | normal |
| Link (a) | 14px | 510 | 21px | normal |
| Nav | 16px | 400 | 24px | normal |
| Body (base) | 16px | 400 | — | — |

---

## Line Heights

| Token | Value |
|-------|-------|
| `--title-1-line-height` | 1.4 |
| `--title-2-line-height` | 1.33 |
| `--title-3-line-height` | 1.33 |
| `--title-4-line-height` | 1.125 |
| `--title-6-line-height` | 1 |
| `--title-8-line-height` | 1.06 |
| `--title-9-line-height` | 1 |
| `--text-large-line-height` | 1.6 |
| `--text-small-line-height` | calc(21 / 14) ≈ 1.5 |
| `--text-micro-line-height` | 1.4 |
| `--text-tiny-line-height` | 1.5 |
| `--editor-line-height` | 1.6 |

**Pattern**: Larger titles use tighter line-heights (close to 1.0–1.2). Body uses ~1.5–1.6.

---

## Letter Spacing (Tracking)

| Token | Value |
|-------|-------|
| `--title-2-letter-spacing` | -0.012em |
| `--title-3-letter-spacing` | -0.012em |
| `--title-5-letter-spacing` | -0.022em |
| `--title-6-letter-spacing` | -0.022em |
| `--text-regular-letter-spacing` | -0.011em |
| `--text-mini-letter-spacing` | -0.01em |
| `--text-tiny-letter-spacing` | -0.015em |
| `--text-micro-letter-spacing` | 0 |
| `--editor-letter-spacing` | -0.00667em |

**Pattern**: Negative tracking on headings and body text for a tighter, modern look. Larger the size, often tighter the tracking.

---

## Font Features & Settings

| Token | Value |
|-------|-------|
| `--font-settings` | `"cv01", "ss03"` |
| `--font-monospace-settings` | `"cv01", "ss02"` |
| `--font-variations` | `"opsz" auto` |
| Font feature settings | `"cv01", "ss03"` |
| Font optical sizing | auto |

Inter Variable is used with optical sizing and specific character variants for refined rendering.

---

## Recommended Type Scale for Implementation

| Role | Size | Weight | Line Height | Letter Spacing | Use |
|------|------|--------|-------------|----------------|-----|
| Display / Hero | 44–48px | 590 | 1.0–1.1 | -0.02em | Main headline |
| H1 | 36–40px | 590 | 1.1–1.2 | -0.015em | Page titles |
| H2 | 28–32px | 590 | 1.2–1.25 | -0.01em | Section titles |
| H3 | 20–24px | 510–590 | 1.3 | -0.01em | Subsections |
| Body Large | 17–18px | 400 | 1.6 | -0.01em | Lead text |
| Body | 15–16px | 400 | 1.5–1.6 | -0.011em | Default |
| UI / Button | 13–14px | 400–510 | 1.4–1.5 | normal | Buttons, labels |
| Caption / Small | 12px | 400 | 1.4 | normal | Meta, captions |
| Micro | 11px | 400 | 1.4 | 0 | Tiny UI |

---

## CSS Variables Quick Reference

```css
:root {
  --font-regular: "Inter Variable", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-monospace: "Berkeley Mono", ui-monospace, "SF Mono", "Menlo", monospace;
  --font-serif-display: "Tiempos Headline", ui-serif, Georgia, serif;

  --font-weight-normal: 400;
  --font-weight-medium: 510;
  --font-weight-semibold: 590;
  --font-weight-bold: 680;

  --font-size-title1: 2.25rem;
  --font-size-regular: 0.9375rem;
  --font-size-small: 0.8125rem;
  --font-size-mini: 0.75rem;
}
```

---

## Implementation Notes

- Prefer **Inter Variable** for optical sizing and consistent rendering across weights.
- Fallback stack prioritizes system fonts (SF Pro, Segoe UI, Roboto).
- Headings use weight **590** with tight line-height and negative tracking.
- Body stays at **400** with comfortable 1.5–1.6 line-height.
- UI elements (buttons, nav, labels) live in the 13–16px range.
- Monospace reserved for code / technical content.
- Serif used sparingly for display moments.

---

*Fonts and typography tokens extracted directly from linear.app production styles.*
