# MASTER.md — Design System & UI Architecture Specification

> **Role:** Single Source of Truth for UI/UX, Design Tokens, Layout Architecture, and Frontend Engineering.
> **Enforcement:** Every generated, modified, or refactored component MUST strictly adhere to the tokens, layout rules, and anti-patterns defined in this document.

---

## 1. Aesthetic Direction & Core Philosophy

* **Design Archetype:** Precision Financial & Operational Enterprise UI (High-clarity, low-noise, tactile surfaces).
* **Visual Hierarchy:** One clear primary focal point per viewport. Rely on deliberate tonal contrast between the base canvas and elevated surfaces rather than heavy drop shadows or decorative gradients.
* **Border & Elevation Discipline:** Use crisp `1px solid` semantic borders (`--border-subtle`) paired with subtle surface step-ups. Avoid heavy multi-layered shadows and glassmorphism blur overuse on dense data screens.
* **Spacing Rhythm:** Strict `4px` base grid (`4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `48px`).

---

## 2. Color Palette & Semantic Design Tokens

Never hardcode raw hex values in components. Always consume semantic CSS variables or mapped Tailwind tokens.

### Light Mode (`:root` / `[data-theme="light"]`)
* `--bg-canvas`: `#F8FAFC` (Base app background — cool slate tint for reduced eye strain)
* `--surface-1`: `#FFFFFF` (Primary cards, modals, data containers)
* `--surface-2`: `#F1F5F9` (Nested panels, table headers, subtle hover surfaces)
* `--border-subtle`: `#E2E8F0` (Card outlines, dividers)
* `--border-strong`: `#CBD5E1` (Form inputs, active borders)
* `--text-primary`: `#0F172A` (Headings, primary values — Contrast > 14:1)
* `--text-secondary`: `#475569` (Labels, descriptions, metadata — Contrast > 6:1)
* `--text-muted`: `#94A3B8` (Placeholders, disabled states)
* `--accent-primary`: `#059669` (Emerald 600 — Primary CTAs, active tabs, positive financial focus)
* `--accent-hover`: `#047857` (Emerald 700 — Hover state)
* `--accent-subtle`: `#ECFDF5` (Emerald 50 — Active pill backgrounds, subtle highlights)

### Dark Mode (`[data-theme="dark"]`)
* `--bg-canvas`: `#090D16` (Deep obsidian-slate base canvas — eliminates OLED smear while staying restful)
* `--surface-1`: `#111827` (Primary elevated cards and containers)
* `--surface-2`: `#1E293B` (Nested elements, table headers, interactive hover states)
* `--border-subtle`: `#1F2937` (Crisp `1px` surface separation)
* `--border-strong`: `#334155` (Input borders, active dividers)
* `--text-primary`: `#F8FAFC` (Primary values and headings)
* `--text-secondary`: `#94A3B8` (Secondary labels and captions)
* `--text-muted`: `#64748B` (Disabled text and placeholders)
* `--accent-primary`: `#10B981` (Emerald 500 — High-legibility primary accent on dark surfaces)
* `--accent-hover`: `#34D399` (Emerald 400 — Hover state)
* `--accent-subtle`: `rgba(16, 185, 129, 0.12)` (Tinted active container fill)

### Semantic Status Tokens (Both Modes)
* `--status-success`: `#10B981` (Income, settled, verified, positive delta)
* `--status-warning`: `#F59E0B` (Pending checks, due soon, low stock)
* `--status-error`: `#EF4444` (Overdue debt, expense spike, validation error)
* `--status-info`: `#3B82F6` (Neutral system notices, sync status)

---

## 3. Typography & Persian (RTL) Rules

* **Direction & Language:** Enforce `dir="rtl"` and `lang="fa"` at the root `<html>` element.
* **Primary Font Family:** `'Vazirmatn', system-ui, -apple-system, sans-serif` (weights: `400`, `500`, `600`, `700`). Never mix more than two font families.
* **Monospace / Code / IBAN / Serial:** `'JetBrains Mono', 'Vazirmatn', monospace`.
* **Tabular Figures (Mandatory):** Every financial figure, invoice number, table cell, KPI metric, date, and counter MUST include:
  ```css
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
  ```
* **Modular Type Scale:**
  * `display` (Hero KPIs): `1.75rem` (`28px`) / `font-weight: 700` / `line-height: 1.25`
  * `h1` (Page Title): `1.375rem` (`22px`) / `font-weight: 700` / `line-height: 1.35`
  * `h2` (Section Header): `1.125rem` (`18px`) / `font-weight: 600` / `line-height: 1.4`
  * `h3` (Card Title): `0.9375rem` (`15px`) / `font-weight: 600` / `line-height: 1.45`
  * `body` (Default UI): `0.875rem` (`14px`) / `font-weight: 400` / `line-height: 1.6`
  * `caption` (Metadata / Badges): `0.75rem` (`12px`) / `font-weight: 500` / `line-height: 1.5`

---

## 4. Layout, Navigation & Cross-Platform Ergonomics

### Logical CSS Only (Zero RTL Drift)
* **Strict Prohibition:** Never use physical directional classes or properties (`ml-*`, `mr-*`, `pl-*`, `pr-*`, `left`, `right`, `text-left`, `border-l`).
* **Required Equivalents:** Always use logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start`, `end`, `text-start`, `border-s`).
* **Icon Mirroring:** Flip directional icons (chevrons, back arrows, step indicators) horizontally in RTL (`rtl:rotate-180`), while keeping checkmarks, charts, and media controls unflipped.

### Responsive Shell Architecture
* **Mobile PWA & Android APK (`< 768px`):**
  * Single-column modular card stack with `16px` horizontal viewport padding.
  * Floating or fixed bottom navigation bar (`3` to `5` items max) with `env(safe-area-inset-bottom)` padding.
  * Minimum touch target size: `44px × 44px` on all buttons, tabs, and icon triggers.
* **Desktop & Tablet (`>= 768px`):**
  * Fixed collapsible right-hand sidebar (`240px` expanded / `72px` collapsed) + sticky contextual top bar (`64px` height).
  * Max content container width: `1440px` centered with `24px`–`32px` grid gutters.

---

## 5. Core Component Specifications

* **Cards:** `background: var(--surface-1)`, `border: 1px solid var(--border-subtle)`, `border-radius: 16px`, `padding: 16px` (mobile) / `20px` (desktop).
* **Buttons & Inputs:** `border-radius: 10px`, minimum height `42px` (desktop) / `44px` (mobile). Inputs must show clear `2px` focus ring using `--accent-primary`.
* **Data Tables (Desktop vs. Mobile):**
  * **Desktop:** Sticky header (`var(--surface-2)`), `48px` row height, subtle row hover highlight, right-aligned text (`text-start`), left/end-aligned numeric columns with `tabular-nums`.
  * **Mobile:** Never cram `5+` columns onto a phone screen. Automatically transform dense tables into clean stacked **Card Rows** (Primary title + Status badge on top; Key amount + Date on bottom) or horizontal scroll wrappers with a sticky primary column.
* **Interactive States (Mandatory on All Controls):**
  * Every button, row, and card action must implement `default`, `hover`, `focus-visible`, `active` (`transform: scale(0.98)`), `disabled` (`opacity: 0.5; pointer-events: none`), `loading` (shimmer skeleton, never layout-shifting spinners), and `empty` states (helpful icon + concise Persian explanation + primary CTA).

---

## 6. Motion & Micro-Interaction Engineering

* **Entrance Curves:** `cubic-bezier(0.22, 1, 0.36, 1)` over `200ms–260ms`.
* **Exit Curves:** `cubic-bezier(0.4, 0, 1, 1)` over `140ms–180ms`.
* **Performance Rule:** Animate ONLY GPU-composited properties (`transform`, `opacity`). Never animate `width`, `height`, `top`, `left`, or `margin`.

---

## 7. Ready-to-Use CSS Variables Block

```css
:root,
[data-theme="light"] {
  --bg-canvas: #f8fafc;
  --surface-1: #ffffff;
  --surface-2: #f1f5f9;
  --border-subtle: #e2e8f0;
  --border-strong: #cbd5e1;
  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;
  --accent-primary: #059669;
  --accent-hover: #047857;
  --accent-subtle: #ecfdf5;
  --status-success: #10b981;
  --status-warning: #f59e0b;
  --status-error: #ef4444;
  --status-info: #3b82f6;
}

[data-theme="dark"] {
  --bg-canvas: #090d16;
  --surface-1: #111827;
  --surface-2: #1e293b;
  --border-subtle: #1f2937;
  --border-strong: #334155;
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --text-muted: #64748b;
  --accent-primary: #10b981;
  --accent-hover: #34d399;
  --accent-subtle: rgba(16, 185, 129, 0.12);
  --status-success: #10b981;
  --status-warning: #f59e0b;
  --status-error: #ef4444;
  --status-info: #3b82f6;
}

html {
  direction: rtl;
  font-family: 'Vazirmatn', system-ui, sans-serif;
  background-color: var(--bg-canvas);
  color: var(--text-primary);
}

.tabular-nums {
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
```

---

## 8. Explicit Anti-Patterns (Strictly Forbidden)

1. **No AI-Slop Gradients:** Do not use generic purple/indigo-to-pink gradients, neon glow borders, or decorative floating blobs.
2. **No Generic 3-Card Grids:** Avoid symmetrical 3-column icon-box marketing cards inside operational dashboards.
3. **No Truncated Code:** Never output `// ... rest of component` or placeholder comments when editing files.
4. **No Unstyled Empty/Loading States:** Every list, chart, and table must gracefully handle empty data and async loading states.
5. **No Physical Margins:** Any use of `ml-`, `mr-`, `pl-`, or `pr-` in Tailwind classes is treated as a layout bug.
