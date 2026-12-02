# Design System — THE BEAUTIFUL GAME

This document defines the visual, typographic, spatial, lighting, and interaction system for **The Beautiful Game**, ensuring all four storytelling chapters feel like one cohesive digital exhibition.

---

## 1. Color Palette

| Token | Hex | Role |
|---|---|---|
| `--bg-primary` | `#080B10` | Primary exhibition backdrop and deep stadium shadow |
| `--bg-secondary` | `#101925` | Secondary chapter surfaces and panel contrast |
| `--bg-navy` | `#172435` | Preparation chapter metallic navy accents and interactive controls |
| `--accent-gold` | `#C6A15B` | Chapter numbers, active states, hotspots, and warm heritage highlights |
| `--accent-silver` | `#D3D8DF` | Metallic trim, technical labels, dividers, and cool highlights |
| `--text-main` | `#F4F3EF` | High-contrast warm ivory body copy and main headings |

### Color Usage Rules
- **No extra brand colors** are introduced outside subtle chapter-specific atmospheric lighting (warm amber/bronze glow in Origins, cool steel glow in Preparation, floodlight contrast in The Moment, gold/silver spotlight in The Future).
- Gold (`#C6A15B`) is reserved strictly for focal markers: chapter numerals, active navigation indicators, selected buttons, and hotspot pins.

---

## 2. Typography

| Font Family | Role | Weights | Scale & Treatment |
|---|---|---|---|
| **Oswald** | Display titles, hero heading, chapter titles, closing statement | 500, 600, 700 | Uppercase, tight leading (`0.95`–`1.05`), wide visual authority (`clamp(2.75rem, 6vw, 6.25rem)`) |
| **Inter** | Editorial descriptions, navigation links, hotspot explanations, documentation prose | 300, 400, 500, 600 | Clean 16–18px body text, `1.65` line height, max measure `58ch` |
| **Roboto Condensed** | Chapter numbers, metadata tags, match-clock UI, technical controls | 400, 700 | Uppercase, tracked (`0.14em`–`0.22em`), tabular numerals |

---

## 3. Layout & Responsive Grid

- **Desktop (`>= 1024px`)**: 12-column CSS Grid (`max-width: 1360px`, generous horizontal gutters, asymmetrical split between large 3D stage and editorial column).
- **Tablet (`768px – 1023px`)**: 8-column grid; 3D viewer retains dominant height so objects never shrink into margins.
- **Mobile (`< 768px`)**: 4-column single-stack flow; typography scales via `clamp()`, 3D stage maintains `min-height: 400px` for comfortable touch orbit, and navigation collapses into an accessible toggle menu.
- **Exhibition Restraint**: Generous negative space, thin `1px` hairlines (`rgba(211, 216, 223, 0.14)`), minimal rounded boxes, and zero generic marketing card grids.

---

## 4. Chapter Lighting & Art Direction

| Section | Model(s) | Lighting Temperature | Key Art-Direction Applied |
|---|---|---|---|
| **Hero** | `vintage-football.glb` | Warm golden key + deep `#080B10` void | Large centered/asymmetrical ball (`exposure: 1.25`) rotating slowly so silhouette and seams invite immediate interaction. |
| **01 — Origins** | `vintage-football.glb` & `scanned-football.glb` | Warm bronze & amber museum spotlight | Enlarged ball presence (+35% visual framing vs original `1-Camera.png`), higher contrast against dark ground, stitching clearly visible. |
| **02 — Preparation** | `futuristic-boot.glb` | Cold metallic silver & `#172435` navy | Clean product-stage presentation with 3 surface hotspots (`MATERIALS`, `SOLEPLATE`, `INNOVATION`) clearly labeled as fictional concepts. |
| **03 — The Moment** | `scanned-football.glb` | Dramatic stadium floodlights & deep shadows | Atmospheric floodlight beams, subtle match-clock graphic (`00:00`–`90:00+`, no fabricated scores), emotional large typography. |
| **04 — The Future** | `futuristic-trophy.glb` | Focused overhead spotlight, metallic silver & gold | Large unobstructed trophy focal point (`min-height: 580px`), sharp metallic sheen (`roughness: 0.28`, `metallic: 0.72`), closing statement. |

---

## 5. Interactive Components & Navigation

- **Top Navigation Bar**: Fixed, minimal (`HOME`, `ORIGINS`, `PREPARATION`, `THE MOMENT`, `THE FUTURE`, `PROCESS`), active chapter underline in `#C6A15B`, and mobile drawer.
- **Scroll Progress Indicator**: `2px` gold progress line fixed along the top edge tracking exhibition scroll depth.
- **3D Viewer Controls**: Consistent minimal toolbar per viewer (`Reset View`, `Auto-Rotate` toggle, `Drag to Orbit · Scroll to Zoom` hint, loading bar, and error fallback).
- **Accessibility**: Semantic landmarks, keyboard-focusable hotspots and buttons, `aria-live` status updates, and `@media (prefers-reduced-motion: reduce)` disabling non-essential transitions and auto-rotation.
