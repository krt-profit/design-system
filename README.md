# DAS KARTELL — Profit Basetool · Design System

The design system of the **Profit Basetool**, the squadron-management web app of the
**„DAS KARTELL"** organization in *Star Citizen*. It defines the brand's
dark sci-fi "technical HUD" look: house orange on a dark gray canvas, **Lato** as the
only typeface, the surfaces and radii of the website's **Design 3.0** (boxes 10 px, tiles
8 px, controls 6 px), corner-bracket HUD frames and a fixed department color system.

> **In one line:** a dark space-organization HUD — geometric, built from *rings
> (planets)* and *triangles (ships/stars)*, lit by a single signature orange
> `#E77E23`, on the same blue-gray surfaces as das-kartell.org (Design 3.0).

---

## Sources

- **GitHub — `krt-profit/basetool`** · <https://github.com/krt-profit/basetool>
  The Spring Boot + Thymeleaf app. Its kernel stylesheet
  (`frontend/src/main/resources/static/css/kernel/styles.css`, cascade layers
  `base, components, page, utilities`) plus the page CSS under `static/css/pages/<domain>/`
  implement this system; the app shell (header, drawer, rail, tab bar, quick access, page head)
  lives in `templates/kernel/fragments/`, copy in `messages_de.properties` /
  `messages_en.properties`, Keycloak theme in `keycloak-theme/krt-theme/`. Navigation rules:
  `docs/specs/ui-design-system.md` REQ-UI-026 / REQ-UI-032, page patterns REQ-UI-027.
- **GitHub — `krt-profit/design-system`** · this project.
- **das-kartell.org — Design 3.0** (WoltLab style „Das Kartell - 3.0", live on the forum; its
  documentation stands at „Entwurf 6", status 12.11.2026, and the live individual CSS goes beyond
  it in places). Surfaces, text colours, border, box/tile/control radii, the box title with its
  36 px orange mark, the label hues, notices, the button hover, text fields, form labels, the
  count badge, links and headings were measured on the live forum on 19.12.2026 (computed styles
  and the served stylesheet), not copied from the documentation. Never derive colours from
  screenshots: with Windows HDR on, the Snipping Tool lifts dark grays and the orange.
- **Corporate Design Manual V2** (`uploads/KRT_Styleguide_V2.pdf`, *Restricted —
  internal use only*). Authoritative for the logo, the typeface and the
  **Bereichsfarben** (department colors).

---

## What the product is

The Profit Basetool is an internal tool for an *org* (player organization) in
*Star Citizen*. Members plan operations and earn/track in-game profit together.

- **Missions & Operations** — plan, brief, crew and review missions („Einsätze"); roll
  them up into operations with shared finances and payouts.
- **Hangar & Inventory** — ships (manufacturer, insurance, fitted status) and
  personal/squadron material inventories („Lager").
- **Refinery & Materials** — refinery job orders, the price/material matrix across
  trade terminals, profit per ship/route.
- **Job Orders** („Aufträge") — cross-squadron commodity requests with handover logging.
- **Bank** — org-unit accounts, custody per holder, permissions.
- **Members & Admin** — roles/permissions, UEX data sync, system settings.

The tenant unit is the **OrgUnit** — a **Staffel** (squadron) or a
**Spezialkommando (SK)**. German is the default language; English is fully translated.

---

## Color system

All values live in [`tokens.json`](tokens.json) → [`tokens.css`](tokens.css).

### House colors

| Role | Token | Hex | Use |
| :-- | :-- | :-- | :-- |
| Hausfarbe (house orange) | `--color-primary` | `#E77E23` | CTA fill, focus, HUD brackets, box-title mark, 2 px header/table rule, standalone links, link hover; the same orange the website uses |
| Zierfarbe hell | `--color-accent-light` | `#EEB64B` | hover of every orange element; orange-family text on control fills |
| Zierfarbe dunkel | `--color-accent-dark` | `#C45C00` | admin-mode chrome, deep accents (not as text) |
| Schwarz | `--color-bg-black` | `#000000` | text on orange (7.4 : 1) and on the light department fills, shadows — **not** a page background |
| Weiß | `--color-white` | `#FFFFFF` | text on coloured fills (danger/success buttons, filled department tags) and on the hovered control, the focus ring on the orange CTA |

**Text on orange is always dark.** White on `#E77E23` reaches only 2.8 : 1 and is not allowed.

### Surfaces & neutrals

From the Design 3.0 style colour set (ACP, RGB in brackets).

| Role | Token | Hex | Use |
| :-- | :-- | :-- | :-- |
| Canvas | `--color-canvas` → `--surface-canvas` | `#0D0F12` (13,15,18) | page background, page head |
| Leiste (bar) | `--color-surface-input` → `--surface-bar`, `--surface-inset` | `#14171C` (20,23,28) | header, footer, drawer, tab bar, table head, the fill of text fields and selects; the sunken third level |
| Box (Grau 4) | `--color-gray-4` / `--color-bg-dark-gray` → `--surface-panel` | `#1A1E24` (26,30,36) | cards, tables, `.list-panel`, modals, toasts |
| Kachel (tile) | `--surface-card` | `#20252C` | a tile inside a box: `.card--inset`, KPI tiles, list tiles |
| Kachel-Hover | `--surface-card-hover` → `--table-row-hover` | `#272D35` | tile hover; row hover of a table on a box |
| Control | `--color-control` → `--control-bg` | `#2F3640` (47,54,64) | resting fill of every non-CTA button-like control |
| Control hover | `--color-control-hover` → `--control-bg-hover` | `#454E5A` | hover fill of non-CTA buttons and segments, with white text (the 3.0 button hover) |
| Tabellen-Zebra | `--table-stripe-bg` | `#1E2329` | every second visible row of a table on a box |
| Zebra / Hover auf Kachel | `--table-stripe-tile` / `--table-row-hover-tile` | `#242930` / `#2C323A` | the same for a table that sits on a tile |
| Rahmen (Grau 3) | `--color-gray-3` → `--surface-raised` | `#2A3038` (42,48,56) | box and tile frames, row dividers, title rules; `.btn-secondary` fill |
| Control-Rand (Grau 2) | `--color-gray-2` → `--control-border` | `#8F9399` | border of every control (5.4 : 1 on a box, 4.0 : 1 on a control fill), scrollbar thumb, status dots |
| Zähler-Badge | `--color-count-badge` | `#3A424D` | title counter `.count-badge`, digits `#ECEEF0` 8.7 : 1 |
| Text (Grau 1) | `--color-gray-1` | `#D7DADE` (215,218,222) | body text, headings, table text, option labels |
| Box-Titel | `--color-title` | `#C9CED5` | upper-case box and section titles |
| Gedämpfter Text | `--color-gray-2-text` | `#9AA1AB` (154,161,171) | form labels, hints, placeholders, field caps, units, inactive tabs |
| Helle Schrift | `--color-text-strong` → `--data-fg` | `#ECEEF0` | data and KPI values, active navigation and tabs, selected-control text, count digits (3.0 `--krt-text-100`) |
| Link im Fließtext | `--color-link` | `#A8AEB7` (168,174,183) | links in running text, always underlined; orange on hover |

Contrast of the text tokens:

| Text | Canvas `#0D0F12` | Bar `#14171C` | Box `#1A1E24` | Tile `#20252C` | Control `#2F3640` |
| :-- | --: | --: | --: | --: | --: |
| `#D7DADE` text | 13.7 | 12.8 | 11.9 | 11.0 | 8.7 |
| `#9AA1AB` muted | 7.4 | 6.9 | 6.4 | 5.9 | 4.7 |
| `#ECEEF0` strong | 16.5 | 15.4 | 14.4 | 13.3 | 10.5 |
| `#A8AEB7` link | 8.6 | 8.0 | 7.5 | 6.9 | 5.5 |
| `#E77E23` orange | 6.8 | 6.3 | 5.9 | 5.4 | 4.3 (bold/large only; small text takes `--color-accent-light`, 6.6) |

Muted text is not used on the control-hover fill (3.2 : 1) — hovered buttons and segments
switch their text to white (8.4 : 1).

**Deliberate departures from Design 3.0.**

- **Control border.** The website draws buttons without a visible frame (fill `#2F3640` on a
  box is 1.4 : 1) and text fields with a `#3A424D` border (1.65 : 1 on a box); the Basetool
  keeps the `#8F9399` control border, because its many inputs need 3 : 1 (WCAG 1.4.11).
- **Text on orange stays dark.** The website's light text on orange buttons reaches 2.4 : 1,
  white on orange 2.9 : 1.
- **Links in running text are underlined.** The website's link gray is only 1.6 : 1 against the
  body text and needs a second cue (WCAG 1.4.1).
- **Lato** stays the one typeface (Corporate Design Manual); the website renders in the system
  font.
- **Upper case** stays on buttons, box and section titles, table heads and navigation; the
  website sets its buttons in sentence case.
- **Page surface.** On wide screens the website sets its content in a centred `#14171C`
  container with a frame, a large soft shadow and a gradient behind it; the Basetool keeps the
  flat `#0D0F12` canvas (the ACP page value) across the full width for its navigation and tables.
- **Department tags stay filled**, because Sub-Radar, Forschung and Marinekorps fall to
  2.0–2.7 : 1 as tinted text. Navigation stays Basetool-specific; the HUD corner brackets are the
  Basetool's frame mark (the website uses corner brackets only around the image of its
  alert-status notice).

### Bereichsfarben (departments)

Each Kartell department owns one fixed hue. **The values are prescribed and are never
altered**, and never used for the logo.

| Department | Token | Hex | Tag text |
| :-- | :-- | :-- | :-- |
| Raumüberlegenheit | `--color-dept-raumueberlegenheit` | `#37BBC0` | black `--color-bg-black` |
| Forschung | `--color-dept-forschung` | `#355DDC` | white |
| Sub-Radar | `--color-dept-sub-radar` | `#A3000A` | white |
| Marinekorps | `--color-dept-marinekorps` | `#7A5E96` | white |
| Profit | `--color-dept-profit` | `#239E33` | black `--color-bg-black` |
| Search and Rescue | `--color-dept-search-rescue` | `#FFD23F` | black `--color-bg-black` |

On the gray surfaces several department hues are too dark to be read as text or as a
thin border, so a department tag is a **filled** chip in the department color with the
text color from the table (all ≥ 5.4 : 1): `.dept-tag.dept-tag--<slug>`. Aliases
`--color-dept-combat` / `-research` / `-marine` (and the matching tag modifiers) resolve
to Raumüberlegenheit / Forschung / Marinekorps.

### Status

Fills reuse the department values: danger `#A3000A` (`.btn-danger`), success `#239E33`
(`.btn-success`, meters, status dots), warning `#FFD23F`, info `#355DDC`. **As text, label tint
and notice stripe** use the Design 3.0 label hues, tuned to one lightness:
`--color-success-text` `#63B981`, `--color-info-text` `#7BACE7`, `--color-danger-text` `#EA8C8C`,
`--color-warning-text` `#D6B23C` (6.9–8.2 : 1 on a box, 6.3–7.6 : 1 on a tile, ≥ 5.0 : 1 on their
own 14 % tint).

### Planet-system tints

The categorical palette of the price matrix. A terminal column is tinted by its UEX
planet: the `--krt-planet-<p>` fill sits behind the column header, the
`--krt-planet-<p>-stripe` hue is the 2 px left stripe of its body cells. `hash-0` …
`hash-11` are the twelve buckets for unknown planets. They carry **planet identity
only** — never status, department or action.

| Planet | Header fill | Hex | Cell stripe | Hex |
| :-- | :-- | :-- | :-- | :-- |
| `hurston` | `--krt-planet-hurston` | `#3A2519` | `--krt-planet-hurston-stripe` | `#7A4A2E` |
| `crusader` | `--krt-planet-crusader` | `#3A2C26` | `--krt-planet-crusader-stripe` | `#C97A6A` |
| `arccorp` | `--krt-planet-arccorp` | `#3A2C1A` | `--krt-planet-arccorp-stripe` | `#B5722B` |
| `microtech` | `--krt-planet-microtech` | `#1F2C3A` | `--krt-planet-microtech-stripe` | `#5A8FB8` |
| `pyro-1` | `--krt-planet-pyro-1` | `#3A3019` | `--krt-planet-pyro-1-stripe` | `#B89538` |
| `pyro-2` | `--krt-planet-pyro-2` | `#2A2018` | `--krt-planet-pyro-2-stripe` | `#8A6F4A` |
| `pyro-3` | `--krt-planet-pyro-3` | `#3A1F1A` | `--krt-planet-pyro-3-stripe` | `#B8503A` |
| `pyro-4` | `--krt-planet-pyro-4` | `#1A2A2A` | `--krt-planet-pyro-4-stripe` | `#4A8A8A` |
| `pyro-5` | `--krt-planet-pyro-5` | `#2A1A2A` | `--krt-planet-pyro-5-stripe` | `#8A4A8A` |
| `pyro-6` | `--krt-planet-pyro-6` | `#2A2A18` | `--krt-planet-pyro-6-stripe` | `#8A8A3A` |
| `terra` | `--krt-planet-terra` | `#1A323A` | `--krt-planet-terra-stripe` | `#3A8AA8` |
| `delamar` | `--krt-planet-delamar` | `#262626` | `--krt-planet-delamar-stripe` | `#7A7A7A` |
| `hash-0` | `--krt-planet-hash-0` | `#3A2020` | `--krt-planet-hash-0-stripe` | `#A85050` |
| `hash-1` | `--krt-planet-hash-1` | `#3A2C20` | `--krt-planet-hash-1-stripe` | `#A87850` |
| `hash-2` | `--krt-planet-hash-2` | `#3A3A20` | `--krt-planet-hash-2-stripe` | `#A8A850` |
| `hash-3` | `--krt-planet-hash-3` | `#2C3A20` | `--krt-planet-hash-3-stripe` | `#78A850` |
| `hash-4` | `--krt-planet-hash-4` | `#203A20` | `--krt-planet-hash-4-stripe` | `#50A850` |
| `hash-5` | `--krt-planet-hash-5` | `#203A2C` | `--krt-planet-hash-5-stripe` | `#50A878` |
| `hash-6` | `--krt-planet-hash-6` | `#203A3A` | `--krt-planet-hash-6-stripe` | `#50A8A8` |
| `hash-7` | `--krt-planet-hash-7` | `#202C3A` | `--krt-planet-hash-7-stripe` | `#5078A8` |
| `hash-8` | `--krt-planet-hash-8` | `#20203A` | `--krt-planet-hash-8-stripe` | `#5050A8` |
| `hash-9` | `--krt-planet-hash-9` | `#2C203A` | `--krt-planet-hash-9-stripe` | `#7850A8` |
| `hash-10` | `--krt-planet-hash-10` | `#3A203A` | `--krt-planet-hash-10-stripe` | `#A850A8` |
| `hash-11` | `--krt-planet-hash-11` | `#3A202C` | `--krt-planet-hash-11-stripe` | `#A85078` |

**Item-class tints** — the categorical palette of a ship component's class, the in-game
„Military / Civilian / Industrial / Stealth / Competition" label shown beside size and grade. The
`--krt-item-class-<c>` hue is the chip border and, mixed to 15 %, its fill; the
`--krt-item-class-<c>-text` tint is the label (≥ 7.7:1 on its fill over a box, ≥ 6.4:1 over the
row hover `--table-row-hover`, ≥ 9.0:1 over the canvas). The hues are muted on purpose, so they
never read as a status, a department or an action — and they carry **item-class identity only**.
A class chip always shows its translated label: the colour is a second cue, never the only one.

| Class | Hue (border, fill) | Hex | Text tint | Hex |
| :-- | :-- | :-- | :-- | :-- |
| `military` | `--krt-item-class-military` | `#8A9455` | `--krt-item-class-military-text` | `#C3CA96` |
| `civilian` | `--krt-item-class-civilian` | `#5C84A8` | `--krt-item-class-civilian-text` | `#ACC5DC` |
| `industrial` | `--krt-item-class-industrial` | `#A8643F` | `--krt-item-class-industrial-text` | `#E2B59C` |
| `stealth` | `--krt-item-class-stealth` | `#9C6688` | `--krt-item-class-stealth-text` | `#D9B5CB` |
| `competition` | `--krt-item-class-competition` | `#449C80` | `--krt-item-class-competition-text` | `#91D2BC` |

Component: `.chip.chip--item-class-<c>` (e.g. `<span class="chip chip--item-class-military">Militär</span>`),
next to a neutral `.chip.chip--data` carrying size and grade (`S1 · A`). An item without a known
class gets no class chip. Specimen: `components/ItemClassChip/preview.html`.

**Starmap tints** — the starmap draws a planet in its `--krt-planet-<p>-stripe` hue (its hash hue
without one of its own) and a moon in that hue mixed half with `--control-bg-hover`. What the planet
palette lacks is added here: the one warm white all stars share, and four steps from dark to light
per surface type, from which the browser paints a body shown large. They carry **body identity
only** — never status, department or action — and appear on nothing but the map and its legend.

| Token | German name | Step 1 | Step 2 | Step 3 | Step 4 |
| :-- | :-- | :-- | :-- | :-- | :-- |
| `--krt-star` | Stern (Ton) | `#F3E6C8` | | | |
| `--krt-body-rock-1` … `-4` | Fels (also a body without a type) | `#4A4745` | `#67625E` | `#837D76` | `#9D968D` |
| `--krt-body-ice-1` … `-4` | Eis | `#5F7A8D` | `#86A0B2` | `#AFC4D1` | `#DBE6EC` |
| `--krt-body-desert-1` … `-4` | Wüste | `#6B4A2C` | `#8F6A3F` | `#B38D58` | `#CDAF7E` |
| `--krt-body-gas-1` … `-4` | Gas | `#7D5A4C` | `#A47A66` | `#C79F88` | `#DCC0A9` |
| `--krt-body-city-1` … `-4` | Stadt | `#2C2723` | `#443A31` | `#5D4D3D` | `#E0B878` |
| `--krt-body-temperate-1` … `-4` | Gemäßigt | `#234C66` | `#2F6D84` | `#5F7A45` | `#8D8F5C` |
| `--krt-body-volcanic-1` … `-4` | Vulkanisch | `#241D1D` | `#3B2B2B` | `#553630` | `#C2452C` |
| `--krt-body-star-1` … `-4` | Stern (Oberfläche) | `#D9A75A` | `#F0CF8C` | `#FBE9BD` | `#FFFAF0` |

Component: `.map-body` (see Starmap). Specimen: `components/MapBodies/preview.html`.

---

## Surfaces & controls

**Rule 1 — surface ladder (Design 3.0).** A page is canvas → box → tile → sunken level:

| Level | Token | Value | Role |
| :-- | :-- | :-- | :-- |
| 0 | `--surface-canvas` | `#0D0F12` | page background; page head (eyebrow, title, CTA) |
| bar | `--surface-bar` | `#14171C` | header, footer, drawer, tab bar, table head |
| 1 | `--surface-panel` | `#1A1E24` | box: `.card`, `.list-panel` (toolbar + table + footer), modals |
| 2 | `--surface-card` | `#20252C` | tile inside a box: `.card--inset`, `.kpi-total--inset`, `.kpi-card--inset` |
| 3 | `--surface-inset` | `#14171C` | something set into a tile, a table inside a padded card — it sinks instead of lifting again |

- **Never the fill of the parent level.** Each step changes the fill; a tile on a box is
  lighter, the third level is darker. More than three levels inside one box are a case for a
  modal or a page of their own.
- **Every level also carries the `#2A3038` frame.** The steps are small (1.06–1.17 : 1), so
  the fill alone does not separate them.
- **Zebra and hover depend on the surface the table sits on:** on a box `#1E2329` / `#272D35`,
  on a tile `#242930` / `#2C323A`; the head is always one step darker than its surface.
  Selection is never the fill alone: orange tint plus a 3 px orange bar.

Specimen: `components/SurfaceLadder/preview.html`.

**Rule 2 — every control has a fill and a visible border.** `--control-bg` `#2F3640`,
`--control-border` `#8F9399` (5.4 : 1 on a box, 5.8 : 1 on the bar), text
`--control-fg` = Grau 1. Applies to `.btn-ghost`, `.btn-quiet-danger`, checkbox/radio,
pagination, `.chip-select`, `.krt-segmented`, `.krt-toggle`, `.krt-switch`. Text fields and selects sink into
the bar fill `--surface-inset` `#14171C` (as on das-kartell.org) and keep the same border. A
hovered button, segment or toggle fills to `--control-bg-hover` `#454E5A` with white text. The frame
colour `#2A3038` is decoration only (rows, box frames), never a control border.

**Rule 3 — selection is not a CTA.** A selected segment/view is never filled orange.
Selected = `--control-selected-bg` (orange tint) + orange border + 3 px orange underline
+ bright bold text (`--control-selected-fg`). The underline is the color-independent cue.

**Rule 4 — muted text is `--color-gray-2-text`.** Grau 2 is a border color, never text.

**Rule 5 — radius by role (Design 3.0).** `--radius-box` 10 px on boxes (cards,
`.list-panel`, modals, toasts, detail panes, tree tables, empty states, KPI cards, scroll
boxes `.hud-scroll`);
`--radius-tile` 8 px on tiles (`.card--inset`, KPI tiles, alerts, flyouts, dropdown lists);
`--radius-control` 6 px on controls (buttons, inputs, selects, segmented controls,
pagination, menu filter, quick-access trigger); `--radius-sm` 4 px on inner elements
(chips, labels, badges). `--radius-pill` only for squadron badges, the bell and the drag
handle; circles for radio and status dots; `--radius-none` for table cells, accent bars and
gauges. **A child never paints over its box's rounded frame:** the child that fills a corner
takes the inner radius `calc(var(--radius-box) - 1px)` — in a `.card--flush` the table head
and the last visible row (stacked: the sort bar or the first row, and the last row), in a
`.tree-table` the head and the last visible row or note, in a `.master-list` the first and last
visible row — and that last row drops its own bottom rule. Visible means `:not([hidden])`, so
collapsed or filtered rows carry `hidden`. A table in a `.card--flush` has no fill of its own; a
`.hud-scroll` clips its content to its own rounded edge. **Panes are not boxes:** a
`.master-list` and a `.detail-pane` that share one framed box as frameless panes, split by a
straight divider, take no radius and no fill, and the box paints. The list pane is then the scroll
list: it fills the box's height, takes the inner radius in the box corners it fills (the left ones
beside the detail pane, all four when it stands alone in the stacked layout, where the page shows
one pane at a time) and clips its rows, which take none; its last visible row drops its rule.
`.master-detail--panes` is this composition, inside a `.card--flush` that is the box. The
HUD brackets follow the rounded corner. This replaces the former 4 px rule; the Basetool's
REQ-UI-007 („4 px radius") has to be amended with the adoption.

List-page building blocks (`krt-components.css`, block „LIST PAGE"):

| Class | Purpose |
| :-- | :-- |
| `.page-head` (`__main`) + `.page-eyebrow` · `.page-title` · `.page-actions` | page head: area (or back link), title with favourite star (*„Lager“ als Favorit*) / start-page toggle (*Als Startseite*) / count, one CTA; both toggles carry `aria-pressed` and keep these labels in both states; `.tab-nav` follows (see Navigation) |
| `.count-badge` | total next to the title — filled `#3A424D`, digits `#ECEEF0` |
| `.list-panel` (`__toolbar`, `__search`, `__chips`, `__footer`) | working surface grouping toolbar, table, footer |
| `.card.card--flush > table.data-table.data-table--stack` | the list table of every list page (see List table) |
| `.krt-segmented` (`__item`, `__count`) | period/status/view switch; active via `aria-current` / `aria-pressed` / `aria-checked` |
| `.krt-segmented--stack` | a setting of three or more options whose labels do not share one phone row (a row's setting in a table, a type's override): ≤ 768 px its segments stand in one column at the full width of their line, divided by the control border, so no segment is left alone on a wrapped line |
| `.krt-toggles` › `.krt-toggle[aria-pressed]` | several choices that hold at once (star systems, commodity categories); see below |
| `.btn.is-filtered` + `.filter-count` | filter button with active filters; square count badge |
| `.filter-chip` (`__text`, `__remove`) | removable active filter; the text ends in an ellipsis where it does not fit and carries the full text in `title`. After two or more chips, `button.filter-chips__reset` („Alle zurücksetzen") takes them all away; with fewer it is not there |
| `.krt-switch` | on/off switch (position + color); a `.count-badge.count-badge--sm` after the label counts the entries it adds |

**A switch that adds entries to the list** („Ausgeblendete Loaner zeigen") carries their number as
the existing `.count-badge.count-badge--sm` after its label, with the number spelled out in its
`title` („2 Loaner ausgeblendet"); at zero the badge carries `hidden`. There is no
switch-specific badge.

**Toggles for several choices.** A `.krt-segmented` holds exactly one choice; where several hold at
once, `button.krt-toggle`s stand in a `.krt-toggles`, which is a `role="group"` with a name or sits
in a `fieldset` with its `legend`. A press switches one on, a second press switches it off
(`aria-pressed`), and the row wraps onto as many lines as it needs. A toggle also stands alone. The
name is what it is called in the game or the catalog, so it is in sentence case, never uppercase; a
name longer than the line breaks inside its toggle.

- **At rest** control fill and border, bold, 44 px high; **hover** as in Rule 2; **focus** the 2 px
  orange ring, 2 px outside the frame.
- **On** the selection of Rule 3: the orange tint over the control fill, orange frame, 3 px underline.
  The name is bold in both states, so a press never moves the toggles behind it. **Hover on** lifts
  the fill and turns frame and underline to `#EEB64B`.
- **`:disabled`** 45 % opacity, no hover; one that is on keeps its underline.
- In forced colours the underline becomes a border, so the state stays visible.

Specimens: [`components/ListPanel/preview.html`](components/ListPanel/preview.html),
`components/ListEntryStates/preview.html`, `components/Toggles/preview.html`.

---

## Action hierarchy

**The filled orange accent marks the ONE primary action per context.** Orange is for
**action + identity** (logo, focus, marks) — never for headings, plain data values or every label.

| Class | Look | Use |
| :-- | :-- | :-- |
| `.btn.btn--cta` | filled orange, dark text, restrained bloom | the single primary action per panel — Anmelden, Speichern |
| `.btn-success` | filled green | status change — Check-In |
| `.btn-outline` | orange outline | emphasized secondary — Crew zuweisen |
| `.btn-outline.btn-add-line` | orange outline, dashed → solid on hover, faint orange tint, full width | adds a row below a list built row by row — Material hinzufügen |
| `.btn-ghost` | control fill + control border → lighter fill, white text on hover | routine repeated actions — Edit, Check-Out, Filter |
| `.btn-quiet-danger` | control fill + border, muted text → red on hover | destructive — Delete |

- **A button that stays on** (*Messen* on the map, *Bearbeiten* on a mission) carries
  `aria-pressed` and is a `.btn-ghost` or `.btn-secondary`, never the filled CTA. Pressed it takes the selection of Rule 3 as a
  `.krt-toggle` does: the orange tint over the control fill, orange frame, 3 px underline. Hover only
  lifts the fill and focus only adds the ring outside the frame, so neither looks like *on*. The
  favourite star is the exception: its filled icon tells the state. The label names the thing and
  stays the same in both states; a button whose label changes with the state („Anpassen" → „Fertig")
  carries no `aria-pressed`, or it would tell the state twice and in contradiction.
- **A list the user builds row by row** (the materials and items of an order, the goods of a
  refinery order, the entries of a Lager booking) offers its add action at both ends. Below the
  last row sits a full-width `.btn.btn-outline.btn-add-line`: the orange outline of
  `.btn-outline`, `border-style: dashed` at rest and `solid` on hover, on
  `color-mix(in srgb, var(--color-primary) 6%, transparent)` (hover takes the outline's 12 %
  tint), the `plus` icon left of the label („Material hinzufügen"). Its compact twin closes the
  section head: `.btn.btn-outline.btn-xs` with `plus` and a short label („Material"), whose
  accessible name and `title` are the full label. Neither takes the filled CTA orange, which
  stays the form's one primary action, nor the gray look of the fields or the dashed gray frame
  of a computed field; neither label carries a „+" character. After either button the new row
  scrolls to the middle of its scroll area (no animation under `prefers-reduced-motion`) and its
  first editable control takes the focus.
- **A button or field error that shows only in some states** (a retry, an undo, a step-dependent
  action, a validation message) is hidden with the `hidden` attribute (see Hidden parts).
- **Form labels are muted** (`--color-gray-2-text`, as on das-kartell.org); the input values are
  the brightest thing in a form. A label that wraps a checkbox or radio names an option and stays
  Grau 1.
- **Panel headers** use `.panel-header`: bar fill, one orange left bar, light heading;
  orange only for the chevron and the active state.
- **Data values** (names, frequencies, IDs) use `.data-value` — `--data-fg` `#ECEEF0` on a bar
  chip.
- Named tokens: `--action-primary`, `--action-emphasis`, `--action-neutral`, `--data-fg`.

Specimens: `components/ActionHierarchy/preview.html`, `components/AddLine/preview.html`.

---

## Components

### Card & chip

- **`.card`** — box surface with a `#2A3038` frame and 10 px radius, lighter than the
  bracketed `.hud-box`. Variants `--inset` (tile `#20252C`, 8 px), `--accent` (orange top
  bar), `--flush` (no padding, wraps a table/list). Compose with `.card-head` / `.card-title`,
  `.kv-list`, `.section-title`.
- **Box title (Design 3.0).** `.card-head`, a leading `.card-title` and `.section-title` are a
  title bar: 0.8125 rem bold upper-case, 0.08 em tracking, `--color-title`, a `#2A3038` rule
  below and a 36 × 2 px orange mark at its left end.
- **Headings (Design 3.0).** `h1`–`h6`, the page title and the titles of the dialog
  (`.krt-modal-head h2`), the confirm dialog (`.krt-confirm-title`) and the toast
  (`.notification-toast h4`) included, are Lato Bold in Grau 1, in
  sentence case and without tracking, as on das-kartell.org (the website's 600 is not in the Lato
  set; the browser takes Bold). Orange stays for actions and marks; box and section titles stay
  upper-case.
- **Status labels (Design 3.0).** `.status-pill`, `.status-badge` and the status chips show
  their colour as text, a 38 % frame and a 14 % fill (`color-mix` with `currentColor`); the text
  uses the label hues (`#63B981`, `#7BACE7`, `#EA8C8C`, `#D6B23C`; on the tinted fill ≥ 5.4 : 1
  on a box, ≥ 5.0 : 1 on a tile).
- **Alerts (Design 3.0 notices).** `.alert` + `-success`, `-warning`, `-danger` or `-info` is a
  tile `#20252C` with a 1 px `#2A3038` frame, a 4 px stripe in the status hue on the left
  (≥ 6.3 : 1 on the tile) and Grau 1 text, 8 px radius; a bare `.alert` has no stripe colour of
  its own. A page shows alerts below its page head and the tabs after it.
- **`.chip`** — inline data label (order kind, quality, claim, count), 4 px radius. Tone
  variants `--primary/--success/--danger/--warning/--info/--muted`; the status tones follow the
  status-label style above, `--primary` is accent text in an orange frame on an orange tint, and
  `--data` is for "key: value" chips (`ALP: 1,200 SCU`). A chip
  that shows only in some states is hidden with the `hidden` attribute (see Hidden parts).
- **Source mark on a data chip.** A `.chip--data` that names a related item can say where the
  relation comes from: the name in `strong`, then the mark as plain text
  (`<span class="chip chip--data"><strong>Polaris</strong> <span>Artikel</span></span>`). The
  relation's state sets the look: an active one stays `.chip--data` (one the organisation entered
  itself over the read source may take `.chip--primary`), an inactive one is `.chip--idle` (the
  muted tone, its name dimmed to `--color-gray-2-text`), a switched-off one `.chip--off` (idle,
  its name struck through). The mark always names the state in words („ruht", „abgeschaltet"), so
  neither the dimming nor the line is the only cue. Who may not see sources gets the chip without
  a mark. Specimen: `components/ChipLines/preview.html`.

Specimen: `components/CardChip/preview.html`.

### Navigation (app shell)

One model on every device (REQ-UI-026, REQ-UI-032), rendered from one entry registry; rights stay
on the server. Specimens: `components/AppHeader`, `components/NavDrawer`, `components/NavRail`,
`components/MobileTabBar`, `components/QuickAccess`, `components/PageHead`.

- **Header** (`body > header`, sticky on every page, `--z-header`): hamburger, Basetool mark +
  `appTitle` (leads to the start page), `.palette-trigger` „Seite oder Aktion suchen …" with
  `STRG K` (`.nav-kbd`), the bell `.notification-bell-btn` with the orange `.notification-badge`
  in the flex row, `.admin-mode-chip` only in `body.admin-mode`. No stylesheet makes `html` or
  `body` a scroll container; sticky content below stops at `--krt-header-height`.
- **Drawer** (default, ≥ 769 px): `.sidebar` 320 px on `--surface-bar` over a 80 % + blur scrim,
  0.4 s slide, `inert` when closed. Zones: head (mark, title, close) · context (org-unit switcher
  only with > 1 unit, menu filter, „Anpassen") · list (only zone that scrolls) · foot
  („Administration", personal panel, user row with name, `<unit> · <role>`, language, logout).
- **Groups by task**, at most four for members: Einsatz & Flotte (`wedge`), Logistik (`crate`),
  Handel (`swap`), Staffel (`users`), + Kartellbank (`bank`) for bank staff; ~9 links, sibling
  pages are tabs of one page. Group heads upper-case 0.7 rem / 0.12 em with a 16 px icon, links in
  normal case (Lato 400, 0.9 rem) — an approved exception to „navigation is upper-case". Current
  page: `.nav-link.is-active` + `aria-current="page"` (bar fill, bright bold, 3 px inset orange
  bar); its group is always open (`.nav-group.is-active`, orange head).
- **Favourites** (star `.nav-star` in the page head, max 12) form the top group; one the active
  unit does not offer is `.is-unavailable` with „In … nicht verfügbar". **„Anpassen"**
  (`.sidebar.is-editing`): star + eye per link, arrow reorder (`.krt-reorder`, Alt + ↑/↓), hidden
  pages under „Mehr" (`more`), resets per section. **Administration is a mode**
  (`.sidebar.is-admin-mode`, „Hauptmenü" back + ADMIN chip, three admin groups collapsed).
- **Three desktop modes** (`body[data-nav-mode]`, switch „Darstellung" = `.krt-segmented--sm`
  Schublade · Leiste · Angeheftet, stored per user): drawer ≥ 769 px · **icon rail** ≥ 1025 px
  (`.nav-rail` 64 px on `--surface-panel`, 48 px `.nav-rail-btn`s, one per group, `.is-current`
  orange + inset bar; `.nav-rail-flyout` 280 px, 3 px orange top, disclosure: hover ~200 ms /
  click, closes ~300 ms after leave or on Esc; foot: shield = admin mode, with
  `aria-pressed` and the label *Admin-Modus* in both states, avatar flyout = user, unit, personal,
  shortcuts, „Anpassen", mode switch, language, logout) · **pinned sidebar**
  ≥ 1280 px (the drawer docked at 300 px, no head/close/scrim; 1025–1279 px renders the rail).
  Both set `--krt-nav-width`, `padding-inline-start` and `scroll-padding-inline-start`.
- **Phone** (≤ 768 px): 56 px header (mark, title, `.header-search-btn`); fixed
  `.mobile-tabbar` (64 px + safe area, `--z-tabbar`) with five `.mobile-tab`s — three chosen slots
  (default Missionen · Lager · Aufträge; `.is-standin` at 75 %), „Meldungen" with
  `.mobile-tab-badge`, „Menü" opening the drawer as a sheet (accordion groups, 44–48 px rows,
  `.nav-group-count`). The footer hides; `main` reserves `--krt-tabbar-height`.
- **Quick access** (`Strg`/`⌘ K`, the header trigger, the phone search): `.krt-modal.palette-modal`
  of the one dialog shape — `.palette-input-row` (combobox) over `.palette-results` (listbox,
  `aria-activedescendant`), `.palette-group-label`, `.palette-row(.is-selected)` with icon,
  label with `<mark>` hit, `.palette-row-crumb`, favourite star, `↵`; empty state „Keine Treffer.
  Signal verloren."; `.palette-foot` key hints. Full screen with „Abbrechen" on phones. Folded
  matching (case, diacritics, ß/ss, ä/ae) in the menu filter and here.
- **Page tabs** (`.tab-nav` below `.page-head`, only with ≥ 2 permitted tabs; `.is-clipped-start`
  / `-end` fade a scrolled edge). Options inside a tab are a `.krt-segmented` switch, not tabs
  (e.g. Lager: Mein Lager | Einheitslager).
- **Accessibility & motion:** focus returns to the opener; Escape closes drawer, flyouts and the
  quick access; group heads are `<button aria-expanded>`; only colour transitions and the drawer
  slide move, `prefers-reduced-motion` removes both. Touch floor 44 px up to 1024 px or with a
  coarse pointer, 32 px (`--touch-target-dense`) for dense controls on the mouse classes.

### List table

Every list page renders `.card.card--flush > table.data-table.data-table--stack` (REQ-UI-027
rule 6). Specimens: `components/DataTable`, `components/DataTableStack`. A list whose items fall
into named groups, each with its own small set of fields (the standings of one faction), uses
group bands instead (see *Group bands*).

- Rows ≥ 56 px (`.data-table--compact` 44 px). The first column is an `a.row-link` with
  `.cell-title` (bright bold) and `.cell-sub` (muted, `--fs-xs`) — the whole row is the link and
  shows the focus ring; numbers `.num`, status `.cell-status`, actions `.cell-actions`
  (`.btn-xs` ghost / success / quiet-danger, never `.btn--cta`), a `.row-chevron` at the end; no
  column holding only „Öffnen".
- **Hit area:** the link's `::after` covers the row at `z-index: 1`, so a click anywhere in the
  row opens it — meta cells, status, the decorative chevron, on every width. Only the controls in
  `.cell-actions` (every child but the chevron) sit above it with `position: relative;
  z-index: 1`; a control a page places in another cell needs the same lift, or it is covered. Keep
  the chevron a direct child of `.cell-actions`, never inside a wrapper, and give the link's cell
  no `opacity`, `filter` or `transform` (dim its content instead), or the later cells cover the
  link. A child whose popup is open (`:has([aria-expanded='true'])`) rises to
  `--z-popover-raised`, above the following rows' links.
- **Cue:** the chevron is Grau 1 at rest. On row hover outside a control and on
  `a.row-link:focus-visible` it turns house orange and the `.cell-title` gets a house-orange
  underline (0.2 em offset); both fade in 0.2 s.
- Head: `--surface-bar`, `--fs-2xs` upper-case, 0.06 em, 2 px orange rule. Sortable columns carry
  a `.sort-header` button in the `th` with `aria-sort`; `.sort-header__mark` shows ↕ muted, ▲ / ▼
  orange.
- Zebra on every second **visible** row (`:nth-child(even of :not([hidden], .detail-row))`,
  `--table-stripe-bg`), hover `--control-bg` — also on plain tables.
- **Relation line** `.cell-relation` — a row whose item grants or points to other items states
  that under its title and sub line: the `arrow-right` icon, then the text in
  `--color-info-text`, `--fs-xs`, `--space-1` above („Loaner: Idris-P · MPUV Cargo"). When the text
  wraps, the arrow stays beside its first line: the line aligns to the top and the icon is one line
  box tall (`height: 1lh`). One relation line per row; it is information, never a link or an
  action, and the row link still covers it.
- **Hidden entry** `tr.is-hidden-entry` — an entry its holder hid stays out of the list until a
  switch lists hidden entries; then its row carries `.is-hidden-entry`. Its content dims to 0.45,
  the disabled opacity, while the `.chip.chip--muted.row-hidden-chip` „Ausgeblendet" in the first
  cell (directly or in a line of it) and the controls in `.cell-actions` (the „Einblenden" action,
  `eye` icon) keep full strength. The rule dims the link's content, never the `a.row-link` or its
  cell (see Hit area), so the row opens like every other; zebra and hover stay. `tr.is-inert` is
  not a hidden entry: it dims the whole row of a permission matrix, actions included.
- **Labelled chip lines** `.chip-line` — a cell that lists related items under more than one
  relation holds one line per relation: a `.chip-line__key` (`--fs-2xs` bold upper-case, 0.08 em,
  muted: „Gewährt", „Loaner für") and then its chips, wrapping; stacked lines keep `--space-1`
  apart. A relation without items leaves its line out, and a cell without any shows a muted „–"
  (`.text-muted`). Specimen: `components/ChipLines/preview.html`.
- **More chip** `.chip-more` — a cell that lists people or items as chips shows the first four and
  then a `<button class="chip chip--primary chip-more">` „+ n weitere" with `aria-expanded` and
  `aria-controls`. It opens the rest in a details row below (`hidden` toggled) and reads
  „Weniger anzeigen" while open; the chips wrap in a `.chip-line`. The chip takes the pointer,
  the body font and a stronger primary tint on hover and focus, and the dense touch height on
  touch and narrow screens. Specimen: `components/ChipLines/preview.html`.
- **External chip** `.chip--external` — a person a view lists beyond the scope it is narrowed
  to, because they share their data with every unit, keeps the plain chip with a dashed border
  and the muted text colour. A `title` says why, and a `.visually-hidden` text after the name
  („kein Einheitsmitglied“) names it for screen readers, so the dash is never the only cue.
  Specimen: `components/ChipLines/preview.html`.
- A table inside a padded `.card` sits on `--surface-inset`, never on the card's gray; inside
  `.card--flush` it has no margin, frame or fill of its own, and its head and last visible row
  take the card's corners (Rule 5).
- **≤ 768 px** the row stacks: title + status on line 1, the other cells as one muted meta line
  separated by `·`, `data-label` prefixes its value, a lone chevron centred right; the head is
  visually hidden unless it holds `.sort-header`s, which stay as a sort bar. Nothing scrolls
  sideways. An empty list is an `.empty-state`, never a `colspan` row.
- **Row actions on a phone** follow the meta line at its end and take a line of their own when it
  is full; they never sit beside the title. The title keeps the line's full width and wraps only
  between words, never inside one, and every action keeps its 44 px target.
- **Row actions on a tablet** (`.data-table--wrap-actions`) — a table whose rows carry different
  numbers of icon actions lets them wrap at two 44 px targets per line on the tablet class
  (769–1024 px), so one row with three actions does not widen the action column of every row and
  push the table past its box. A column whose value the title's sub line can also carry (a
  location) may fold into that sub line on the same widths.

### Tree table (nested data)

For deeply nested data (inventory: Material → Nutzer/Stack → Eintrag) use `.tree-table`
instead of nested tables:

- **One sticky header** (`.tree-head`); depth is shown by indentation + left rails
  (`.tree-row--group/--mid/--leaf`), never by repeated column headers.
- All rows share one grid template (`--tree-cols`); numeric columns right-aligned + `tabular-nums`.
- **Quality** = 0–1000 gauge (`.tree-gauge`); **amounts** = bright value + dimmed unit (`.tree-amount` / `.tree-unit`).
- **A secondary figure** of a group, such as an estimated aUEC value, is a dimmed line under its
  amount (`.tree-value`, the number in `.tree-value-num`), right-aligned and tabular like the
  amount. It sits on group rows only, never on stacks or entries, and is left out where the figure
  does not exist rather than shown as a placeholder.
- **A sum row** closes the tree when the groups add up to something worth reading
  (`.tree-row--total`, after the last group): the label in the head's style (`.tree-total-label`,
  optionally with the `?` hint), short notes on what the sum leaves out, one per line
  (`.tree-total-notes` / `.tree-total-note`), under the context columns, and the total under the
  amount column (`.tree-total-amount` / `.tree-total-value` + `.tree-unit`). It totals the rows
  shown, so it follows the filter, and its label says when a filter narrows them („(gefiltert)").
  While rows are marked for a bulk action it totals only the marked rows, says so in its label
  („(Auswahl)") and shows even at zero; it never shows the shown rows' total beside it, and it
  returns to that total once nothing is marked. **≤ 768 px** the total and then the notes move
  under the label, so the row reads without scrolling sideways.
- **A status chip beside a name** („Gestohlen", „Niedrig", „Umzug ausstehend") follows the
  `.tree-label` in `.tree-name`. On the mouse classes it sits beside the name, which truncates.
  **Up to 1024 px or on a coarse pointer** the name wraps instead, and the name cell becomes a
  two-column grid: the chevron, then the name at the column's full width, with every chip on its
  own line under the name, so no word of the name breaks. A chip there that is wider than the
  column wraps between its words, never inside one, so the name column's minimum must hold the
  longest word of its chips and the mid-row indent. A context cell that holds a badge, a name and a
  chip wraps (`flex-wrap: wrap`), so the chip moves under the name instead of over the next column.
  No chip ever reaches into the next column.
- **Leaf controls** sit in `.tree-leaf-main`, spanning the name/context/quality columns.
- **Actions** use `.btn-xs`; `.tree-cell--actions` has a left gutter. One emphasized action per row.
- **Notes render only when a note exists** — an indented `.tree-note` block (~80ch).
- **Collapsed rows carry `hidden`.** The head and the last visible row or note take the frame's
  rounded corners, and that last row drops its bottom rule (Rule 5).
- **One width for header and rows:** the table is never narrower than its columns
  (`min-width: min-content`), and the header row carries the bar fill and the orange rule, so
  header and rows always end at the same edge. In a narrow container wrap it in
  `.hud-scroll.scroll-x`; the scroll box is then the frame and the table drops its own.

Specimen: `components/TreeTable/preview.html`.

### Entry associations (split quantities)

The Auftrag/Einsatz control on a Lager-Eintrag. One entry carries **several** Aufträge
*and* several Einsätze; its quantity is split separately per Auftrag and per Einsatz.
Per `.tree-field` an **`.assoc-split`** group shows clickable **`.assoc-chip`** tokens
(**`--order`** orange, **`--mission`** blue) with label + **`.assoc-chip__amt`**, a dashed
**`.assoc-add`** (in `.assoc-add-wrap`) opening an **`.assoc-pop`** popover
(`position: fixed`) — a `.krt-combobox` to add, or `.assoc-pop__menge` (amount + remove)
for a clicked chip — and a trailing **`.chip`** rest indicator.

- **Reconciliation:** amounts sum against the entry total. Rest 0 = `.chip--success`;
  rest > 0 = `.chip--muted` („… frei", allowed); over-allocation = `.chip--danger`, rejected.
- Auftrag suggestions: only orders whose `requiredMaterialIds` contain the material, plus assigned ones.
- **Read-only** without `LOGISTICIAN/OFFICER/ADMIN`: chips not clickable, no add button.
- **Personal entries** carry no association.
- **Data:** two join tables per entry — `{ jobOrderId, amount }`, `{ missionId, amount }`;
  changes carry `version` (optimistic lock).

Specimen: `components/EntryAssign/preview.html`.

### Herkunft-Picker (Ausbuchen/Umbuchen)

When booking out or rebooking, one amount input per earmark tag and dimension
(Auftrag/Einsatz) sets where the deduction comes from; the rest comes from the
unallocated share. Rest chip in the `.chip` tones, danger warning when the free rest is
not enough, proceeds coupling (SELL only) as an info box. Classes:
`.herkunft-help/-body/-dim(-cap)/-tag(-name/-max)/-input(--auto)/-auto/-restline/-warn/-proceeds(*)`.
Specimen: `components/HerkunftPicker/preview.html`.

### Mission page (tabs, modal, assign board)

- **`.tab-nav` / `.tab` / `.tab-count`** — page tabs on the bar surface (active = bright +
  3 px orange underline; `role="tablist"`, arrow keys, `?tab=` / `#tab=` deeplink) and
  **`.facts-bar`** — quick-fact strip under a sticky page head. Specimen: `components/TabNav/preview.html`.
- **`.krt-modal*`** — modal on the panel surface (orange top edge + HUD corner brackets on a
  blurred scrim; `--danger` variant; `--wide` = 600 px; ONE filled CTA, ghost cancel,
  focus trap + Esc; destructive modals name the consequence). Specimen: `components/Modal/preview.html`.
- **Assign board** — `.person-row` (+ `.row-grip` / `.row-sub` / `.is-selected`),
  `.status-dot(--on)`, `.drop-zone` (+ `.is-over`, `.drop-hint`) and **`.chip-select`**.
  Units are open-ended (no slots); always a click + keyboard fallback beside drag & drop.
  HVU marking = `.chip.chip--warning`. Specimen: `components/AssignBoard/preview.html`.
- **Master-detail & ingredient quality** — `.master-detail` / `.master-list` /
  `.master-row(.is-active)` / `.detail-pane` (list → detail, ↑/↓ + deeplink; collapses on
  mobile; two boxes side by side, or frameless panes inside one box with
  `.master-detail--panes`, rule 5) and `.quality-block` / `.quality-row` / `.quality-affects` (quality 0–1000 scales
  only its mapped stats, live ×-factor on the stat chips). A row is a `button` (or a link):
  `.master-row` itself clears the browser's button look — fill, frame, font, alignment, full width
  — and keeps a transparent 3 px left bar, so the active bar does not shift the text. A page adds
  only its own layout to a row, never that reset, and nothing that outranks the row's hover and
  active fills. Specimen: `components/MasterDetail/preview.html`.

### Tiles inside a box

Blocks a card or a dialog sets into itself. Each is a tile of the surface ladder (Rule 1):
`--surface-card` on the box, the `#2A3038` frame, `--radius-tile` 8 px.

- **Diff box** `dl.diff-box` — what a change adds and drops before it is applied (a waiting
  revision of an imported list). One `dt` per group in muted `--fs-sm` — „Neu", „Entfällt", and
  where it helps „Wirkung" — beside its `dd`; a group of rows holds a `ul.diff-box__rows` with one
  `li.diff-box__row` per row as the source writes it (`Kraken → Polaris, Ironclad Assault`, the
  arrow `aria-hidden`). An empty group says so in muted text („keine Zeile") instead of
  disappearing. The labels carry the meaning: no success or danger tint, because a dropped row is
  not an error. **≤ 768 px** each label stands above its rows. Specimen:
  `components/DiffBox/preview.html`.
- **Row note** `ul.diff-box__notes` — what a diff-box row affects beyond itself, such as the
  entries made by hand that the change makes redundant. The list closes its `li.diff-box__row` and
  takes a line of its own under the row's texts, `--space-1` below them; its `aria-label` names
  what it lists („Betroffene Paar-Einstellungen"). Each `li.diff-box__note` names one entry in
  muted `--fs-sm`, one step below the row (the setting and its pair: „Nicht gewähren" für
  Pioneer → Carrack), followed by one `.chip` that says what becomes of it, in the tone of that
  meaning: `.chip--info` when the change then covers the entry („Artikel deckt danach ab ·
  Eintrag kann weg"), `.chip--warning` when the entry then has no effect („Greift danach nicht
  mehr · Eintrag kann weg"); its `title` says it in a full sentence. The tint stays on the chip,
  the row and the note text keep none. A row without notes has no list. When the line is full, on
  a phone above all, the chip moves under its text and wraps between its words, so it never
  reaches past the tile. Specimen: `components/DiffBox/preview.html`.
- **Choice tiles** `.choice-list` / `.choice-tile` — a list in a dialog whose items each need one
  decision (entries of an import that look like loaners). A tile holds `.choice-tile__name` — a
  bright bold `.choice-tile__title` over a muted `--fs-xs` `.choice-tile__sub` that says why the
  item is listed — and then the decision: a `.krt-segmented` of radios with the safe choice checked
  (it wraps inside the tile instead of scrolling), or one `.btn-xs` action (`.btn-quiet-danger`
  with `trash` for a deletion). The control moves under the name when the dialog is narrow. Each
  list follows a `.form-label-sm` caption and a `.form-hint`, and scrolls past 21rem so several
  lists fit one dialog. No tile carries a `.btn--cta`; the dialog's foot keeps its one primary
  action.
- **Help card** `.card.card--inset.help-card` — the advice a dialog gives before the user acts
  (the export settings an import needs), below the dialog's lead sentence: a `.help-card__title`
  (bright bold, the `info` icon left of the text) and a `ul.help-card__list` in `--fs-sm`. It is
  advice, not a status: no tint and no alert frame. A warning about the user's data goes into an
  `.alert` instead.

Specimen of both: `components/DialogTiles/preview.html`.

### Group bands (one tile per group)

A list of named groups, each holding its own few fields or values (the factions of the reputation
page and their standings), inside the list's box (a `.list-panel` or a `.card.card--flush`), in
place of its table. Use it where a table would repeat the group's name on every row, so the eye
could not tell where one group ends.

- **Bands** `.group-bands` > `section.group-band` (`aria-labelledby` its name) — one tile per
  group (`--surface-card`, hairline frame, `--radius-tile`), `--space-2` apart. On the mouse
  classes the head is a column on the left (11–15rem) and the body fills the rest; **≤ 1024 px**
  the head is one line above the body, the name left and its chip right.
- **Head** `.group-band__head` — the group's name as an `h2.group-band__name` (bright bold,
  `--fs-body`, never truncated) and, where the group has a state of its own, one `.chip` under the
  name: how many of its fields are filled („2 / 4 erfasst", `.chip--muted`, `.chip--success` once
  all are). No chip where the group has no such state.
- **Body** `.group-band__body` — an auto-fill grid of the group's blocks, 15rem minimum; a page
  widens it with `--band-min` on the bands when its blocks carry more. A group with fewer blocks
  keeps the same tracks, so the fields of all bands line up in columns.
- **Field block** `.band-block` — one field of the group: `.band-block__top` with the
  `label.band-block__label` (muted bold, `for` its control) and, at the right end, a muted
  `--fs-xs` `.band-block__meta` (when it was last changed: the date, the full time stamp in its
  `title`); then the control at full width, then an optional step meter. The label line wraps
  before the meta reaches into the label.
- **Value lines** `ul.band-lines` > `li.band-line` — a read-only block lists values instead of a
  control (who holds which standing): a `.band-block__label` span names the block, then one line
  per value, highest first, a hairline between lines. A line holds `.band-line__top` — the value
  as `.band-line__value` (bright bold) and its count as a `.count-badge.count-badge--sm` — then
  its step meter and a `.chip-line` of holders, which ends in the `.chip-more` toggle when more
  holders are hidden; the hidden ones follow in a second `.chip-line` with `hidden`.
- **Step meter** `.step-meter` > `.step-meter__step` (`.is-reached`) — where a value sits on a
  fixed ladder of steps: one segment per step, 3 px high, 2 px apart, house orange up to the
  reached step, Grau 3 beyond. It is the stepped sibling of the continuous `.tree-gauge`. It carries
  `role="img"` and an `aria-label` / `title` „Stufe 3 von 7", and shows only for a value that is
  set: an empty field has no meter rather than an empty one.
- **≤ 768 px** the padding around the bands and inside each band shrinks to `--space-3`; the
  blocks stack.

Specimen: `components/GroupBands/preview.html`.

### Starmap

The map of the star systems: own graphics only — no image file, no Fan Kit asset, nothing traced
from the game. Orange marks the selection and nothing else on the map; no status or department
colour tells a kind of place. Everything drawn sits on the canvas.

- **Bodies** `.map-body` (an SVG `g` or `svg`) — a small body is one `circle.map-body__disc` in the
  hue of `--map-tone`, which the page sets to the planet's `--krt-planet-<p>-stripe` (see Starmap
  tints). `.map-body--moon` takes its planet's `--map-tone` and mutes it, `.map-body--star` uses
  `--krt-star` and stands on a `.map-body__glow` ring, whose radius is the disc's + 3. Every body
  has a light edge in Grau 2 text (`#9AA1AB`, 7.4:1 on the canvas), so a dark planet stays visible.
- **Surfaces** — from a radius of 26 px a body shows its painted surface instead of the disc, framed
  by a 3 px `.map-body__ring` in its hue and, outside it, the 1 px `.map-body__edge` (radius + 3.5).
  The browser paints the surface from the four `--krt-body-<type>-*` steps, seeded by the body's id,
  so the same body always looks the same; planets and moons are dimmed to 62 % so symbols and names
  stay readable, a star keeps its light. `components/MapBodies/surface.js` is the reference painter.
- **Place symbols** `.map-symbol` › `<use href="#krt-map-<kind>"/>` from the sprite
  `assets/krt-map-symbols.svg` (its own file, so only pages with a map or place list carry it) — one
  shape per kind, all in Grau 1, told apart by shape alone: `landing` (Landezone), `gateway`,
  `station`, `outpost` (Außenposten), `lagrange`, `asteroid` (Asteroidenbasis), `installation`
  (Anlage), `special` (Besonderer Ort). A canvas-coloured halo carries them over any painted
  surface. `#krt-map-system` marks a system, `#krt-map-body` on `.map-symbol.map-body` a star,
  planet or moon. The same 22 px symbol stands on the map, in lists, filters and search results;
  beside its name it is `aria-hidden`.
- **Marker** `g.map-marker` — a `use.map-symbol` (`x="-11" y="-11" width="22" height="22"`) with its
  `.map-label`. `.is-selected` turns the symbol orange on the `.map-marker__disc` (radius 14) and
  its name bold; `.is-cursor` shows the keyboard cursor `.map-marker__cursor` (radius 16), a dashed
  light ring, so the cursor and the selection never look alike. The marker nearest to a tap within
  22 px takes it, so every marker has a 44 px touch area.
- **Stock signs** `.map-stock` — a small crate, `#krt-map-stock-own` filled for the member's own
  stock and `#krt-map-stock-unit` outlined for the org unit's, 13 px apart when both show. No number.
  Groups and bodies carry the signs of what they hold. Signs stand at a corner of their marker, the
  upper right one first, or beside it, where they cover no other marker, sign or button; only where
  nothing is free do they take the spot that covers least. In the Schema view they stand between
  marker and name.
- **Group** — markers that overlap stand as one `.map-group__disc` (radius 12.5) with their number
  as `.map-group__count`, **whatever their kinds**; so a group never names a kind. Stars, planets,
  moons, landing zones, gateways, stations and the selected place are never grouped, nor is whatever
  a layer keeps single: measuring points, and the stops and waypoints of an open route. One that
  would overlap moves aside, with a `.map-leader` to its true spot.
- **Names and lines** — `.map-label` (`--body` for stars, planets and moons, a muted
  `.map-label__count` tspan for a count), `.map-leader` + `.map-leader__dot` to a name set aside,
  `.map-orbit`, `.map-equator`, `.map-system` (the disc of a system in the overview), `.map-jump`
  (dotted, between systems), `.map-branch` (`--trunk`) for the connectors of the Schema view. A name
  beside a mark starts 5 px beyond its outermost ring, so nothing touches its first letter: the glow
  of a star (6.5 px beyond the disc), the light edge of a painted body (4 px), the disc of a small
  one; at a marker the 22 px symbol, its ring when it is selected or under the cursor. A name keeps
  clear of all signs, and where its own stand in its way it starts 5 px beyond them.
- **Star field** `.map-starfield` — the one exception to the flat canvas: Grau 2 dots behind the
  map area only, one per about 5,200 px², radius 0.4–0.85 px, 18–48 % opacity, smaller and darker
  than any marker. It does not move by itself, is `aria-hidden`, absent under forced colours and can
  be switched off.
- **Forced colours** — bodies become outlined discs, symbols and lines take `CanvasText`, the
  selection `Highlight`.
- **Link to the map** `.place-name` › the name, then `a.place-map` with the `starmap` icon — wherever
  a place that is linked to the starmap is named: tables, details, orders, missions. The name stays
  plain text; only the icon leads to the map, labelled „… auf der Sternenkarte zeigen" (`aria-label`
  and `title`). Muted, orange on hover, 32 × 32 px with a mouse and 44 × 44 px on touch without
  making its line taller. A place without a link carries no icon.

- **Page** `.map-page` — edge to edge in `<main>`, as high as the room between header, footer and tab
  bar. `.map-page__bar` holds the `h1.map-page__title` and the path `nav.map-crumbs` ›
  `button.map-crumbs__step` (Übersicht › System › Körper, the last one `aria-current="true"`, 44 px
  high, scrolls sideways when long); `.map-page__grid` holds the `.map-page__stage` with the
  `.map-page__canvas` (`svg` or `canvas`), then `aside.map-page__panel--list` and
  `aside.map-page__panel--detail`, which carries `hidden` while nothing is open. Three arrangements,
  measured on the page's own width by the container `map-page`, because these are not device classes:
  - **From 1200 px** — the list left (300 px), the map, the details right (380 px); without open
    details the map takes their room.
  - **768 to 1199 px** — one 380 px column on the right; open details replace the list, closing them
    brings it back.
  - **Below 768 px** — list and details share one bottom sheet with a Grau 2 upper edge, box corners
    and a `button.map-page__grip`. `data-sheet` sets its height: `peek` (grip and head only), `half`
    (50 %) and `full` (82 %). The grip steps through the heights on click and key and follows a
    drag; it has its own label („Höhe der Details ändern"). The grip stays in place when the sheet
    scrolls, and `peek` is never higher than `half`. The map keeps the room above the sheet. On a
    page lower than 520 px the controls stand in a row, from 568 px width at the top right beside
    the menu. So `peek` and `half` leave room for the menu, the controls and a one-line message, on
    a landscape phone too. A portrait page lower than about 420 px is too low for that: at `half`
    the message lies over the menu, below about 340 px at `peek` as well. A second message or a
    longer notice needs a portrait page of about 520 px; beside the row, two messages need about 580
    px width. At `full` the map is only a strip, so the `data-sheet` of the open panel hides
    `.map-top`, `.map-controls` and `.map-bottom`. The script then moves the focus to the grip if it
    stood in one of them, and lowers a full sheet to `half` when a step in it raises a message on
    the map („… Rückgängig"), so the message is seen. The title stays for screen readers only.
- **Details** — `header.map-page__head.place-head` › `.place-head__top` (symbol, `.place-head__name`
  with `h2.place-head__title` and one `.place-head__meta` line, then 44 px icon buttons, *Schließen*
  last), a `.chip-line`, `.place-head__actions`; then a `.tab-nav` and the scrolling
  `.map-page__body`. The head and the tabs stay in place as long as three rows of 44 px fit under
  them; where they do not, in a low sheet or column, the body keeps that height, or all the room
  under the grip, and the whole panel scrolls, the head first. The head is what `peek` leaves
  visible. The position of the scroll outlives a change of content or height, so the script sets the
  `scrollTop` of the panel and of its body to 0 when another place opens, and that of the panel when
  the sheet goes to `peek`; otherwise the name can stand above the sheet or behind the grip.
- **Place list** — `.map-page__body.map-page__body--flush` › `h3.place-list__title` and
  `ul.place-list` › `button.master-row`: symbol, `.place-list__main` with the kind as its muted
  `.place-list__sub`, then an optional `.place-list__value` or stock sign. The open place is
  `.is-active` with `aria-current="true"`. What the list shows decides its order: **The area on
  screen** has one title per **planet or moon**, named after it. That body is the first row of its
  group, with the number of its places as the value, a planet's including those of its moons; its
  places follow by kind, in the order of the symbols above, then by name. A moon is a group of its
  own after its planet. What belongs to neither stands first, under „Frei im System", led by the
  star. **A commodity or item filter** has one title for all matches, named after the filter, and
  lists the best price first, whatever body a place lies on: the `.place-list__value` holds the
  price and its age as a `.place-list__sub`, the row's sub names the body beside the kind. Expired
  prices and „Preis unbekannt" follow at the end, their value `.text-muted`. **A search** lists the
  hits of all systems, those in the area on screen first.
- **Map menu** `.map-menu` — top left on the stage, one ghost button with the `layers` icon, the
  **name of the current view** and a chevron, so the chosen view is readable while the menu is
  closed. It opens `.map-menu__panel` (`--z-popover`): *Darstellung* as a small segmented control
  (Aufsicht · Schema · 3D), *Ebenen* and *Hintergrund* as switches, each group under a
  `.map-menu__title`. A choice takes effect at once and leaves the menu open. It reaches
  down to 12 px above the end of the page at most and scrolls in itself beyond that.
- **Map controls** `.map-controls` — bottom right, a column of 44 × 44 px ghost icon buttons: one
  level up (`chevron-up`), `plus`, `minus`, `reset`; a row on a low page (see Page). Never orange:
  the map's one accent is the selection. A button without effect, as *one level up* in the overview,
  carries `aria-disabled="true"`, not `disabled`, so it keeps its place and the focus: a dashed frame
  without the raised fill and a muted icon, no change on hover. The dashes tell it without colour, in
  forced colours too.
- **On the map** — `.map-top` stacks what stands under the menu: a `.map-top__row` for menu and
  filter button, a `.map-top__row.map-top__row--chips` for the `.filter-chip`s with
  `.filter-chips__reset` last, then notes. Chips and reset have the same opaque surface and radius
  here, and what is pressed on them is 44 px on touch. A row without chips carries `hidden` or has no
  child nodes at all; white space alone would keep its box.
  `.map-bottom` holds messages left of the controls. Both let the pointer through between their
  parts, so the map under them stays draggable.
- **Filter chips on a phone** — on a page below 768 px width or below 520 px height, so on a phone
  held either way, the chips are one line, 44 px high however many there are, that scrolls sideways
  without a scrollbar; on a larger page they wrap. A mouse scrolls the line with Shift and the wheel.
  The gaps let the map be dragged. A cut edge fades like a `.tab-nav`, over 24 px, and a chip with
  neighbours is never wider than the room between the two fades. A lone chip takes the width of its
  text, up to the whole line. Where the map controls form a column, the
  chips, their fade and the notes end 8 px before them, so nothing to press lies under a control.
  - **Edges:** the script sets `.is-clipped-start` / `-end` from the scroll position, again when
    chips come, go or change their text.
  - **Into view:** an added chip, and a chip with keyboard focus (`:focus-visible`, so a tap never
    moves its target), at once without animation.
  - **Focus:** after a chip is removed the focus moves to the remove button of the next chip, else of
    the previous one; after the last chip or a reset to the filter button.
- **Note** `.map-note` — one short sentence and at most one `button.map-note__action` (link style,
  44 px on touch). It is the **message with an action** after a step the reader may want to take back
  („Zeigt nur Orte, die Agricium kaufen. Rückgängig", `role="status"`), stays until the next step
  and never covers the controls; at the full height of the sheet both are hidden (see Page). With a
  `.krt-spinner` it says what still loads („Pyro wird noch geladen", `role="status"`). As
  `.alert.map-note` it is a notice in its hue: danger with `role="alert"` for map data that failed
  („… konnte nicht geladen werden. Erneut versuchen"), warning for a limited map, info for a place
  that is gone.
- **Changed map data** — `.krt-livesync-pill` inside `.map-bottom`: „Neue Kartendaten zeigen" with
  the `reset` icon, centred over the messages. The map changes only when it is pressed.
- **Count tiles** `ul.count-tiles` › `button.count-tile` — what a body or system holds, one tile per
  kind: the name left, the `.count-tile__count` right. A tile is a button that sets the matching
  filter (`aria-pressed`, selected like every control: tint, orange frame, 3 px underline), so a
  count is never a dead number. A tile holds its longest name and a three-digit number, on two lines
  where it is narrow; the tiles of a row are equally high. Long German names carry soft hyphens
  (`&shy;`), so they break between syllables.
- **Flash and highlight** — a filter chip that a click elsewhere added carries `.is-added` and
  flashes orange three times in 1.8 s, so the reader sees what changed; under reduced motion it gets
  a steady orange outline instead. A row or tile whose value a live update changed carries
  `.is-updated`: a green tint that fades within 3 s; under reduced motion the tint stands still. The
  script removes both classes after 3 s. The list is not re-sorted under the reader's eyes.

Specimens: `components/MapSymbols/preview.html`, `components/MapBodies/preview.html`,
`components/PlaceMap/preview.html`, `components/MapPage/preview.html`,
`components/MapControls/preview.html`, `components/MapFeedback/preview.html`.

### Routes and measuring

A trade route and a measurement on the starmap, and the list that says the same in words.

- **Path** `g.map-path` — `.map-path__halo` (canvas, below everything) then `.map-path__line` per leg.
  A route is solid light blue (`--color-info-text`), so it never reads as the orange selection;
  `--measure` is a dashed white line. `.map-path__arrow` in the middle of a leg gives its direction,
  `.map-path__point` marks a quantum waypoint, `.map-path__label` carries „4:10 min · 28,4 Gm". A way
  there and back runs as two parallel lines, each on the right in flight direction.
- **States** — on lines, arrows and badges alike: `.is-current` (thicker line, white frame on the
  badge), `.is-done` (muted, still 3:1 on the canvas), `.is-unknown` for a place whose position is not
  known (dotted, badge as a dashed outline) and `.is-through` for what lies behind the globe in 3D
  (dashed and muted).
- **Badge** `g.map-badge` › `rect.map-badge__box` (17 px high, corner 4) + `text.map-badge__text` — at
  the top right corner of the symbol: numbers for the stops of a route („1 · 5", from four on
  „1 · 5 · +2"), letters on white with `--measure` for measuring points.
- **Signs** — `use.map-ship` (`#krt-map-ship`, 26 × 20) at the current stop or in the middle of the
  current leg, turned in flight direction; `use.map-warning` (`#krt-map-warning`, 20 × 20) beside a
  stop with danger and over a leg with a detour. The list says in words what the sign warns of.
- **Exit mark** `g.map-exit` (`role="button"`, `tabindex="0"`, `aria-label`) — where the path leaves
  the system: „weiter nach Pyro · Stopp 3 ›" in a 22 px `.map-exit__box` with a 44 px high
  `.map-exit__hit`. It leads to the next system.
- **Step back** — beside an open route other places carry `.map-marker.is-aside`: 45 % and no name,
  still selectable. A measurement begun over a route puts `.is-behind` on the route's path and badges.
- **Stop list** `ol.route-list` — the same path in words, and the way for keyboard and screen reader;
  one list for a route, a running flight and a measurement. Each `li` holds a `.route-stop`
  (a `button` that selects the place, a `div` where there is nothing to select): the
  `.route-badge` in the tone of the map (`--measure` for letters), `.route-stop__name`, a muted
  `.route-stop__sub` with what is bought and sold; then the `.route-leg` to the next stop on a
  vertical rule: duration and Gm, muted `.route-leg__facts`. A `.route-warning` (`warning` icon and
  text) names danger, detour and an unknown position.
- **States in the list** — `.is-current` (tint, white frame on the badge, `aria-current="step"`; on a
  leg a bright rule), `.is-done` (muted, plus a visually hidden „erledigt"), `.is-unknown` (dashed
  badge or rule, plus the reason in words).
- **Flight bar** `.route-flight` — above the list while a flight runs: `.route-flight__step` says
  where it stands, `.route-flight__actions` holds *Zurück* (ghost) and the one filled CTA for the next
  step („Angekommen", „Stopp erledigt", „Ladeaufträge abhaken (n)"). A reader sees no buttons.
- **Avoided places** `.route-avoid` — the switch *Gemiedenes beachten* in a tile. While it is on, the
  tile has a yellow frame and shows `.route-avoid__hint`, because the shown way is not the shortest.
- **Small map** `.route-maps` › `a.route-map` — the drawing of the route view without controls
  (`svg.route-map__drawing`, hidden from screen readers) beside a route, one field per system in
  flight order with its `.route-map__name` at the bottom left. The whole field opens the starmap; its
  `aria-label` names the system and the stops. The drawing is fitted into the field
  (`preserveAspectRatio="xMidYMid meet"`), so every stop with its badge stays in view at every width.
  Fields are 190 px high and at least 300 px wide; up to
  768 px they are 130 px high and 84 % wide and scroll sideways with the next one showing at the edge.
  A single field takes the full width. `.route-map__note` carries the loading state (`aria-busy`,
  `.krt-spinner`) and the failure, which keeps the link to the starmap.

Specimens: `components/MapPaths/preview.html`, `components/RouteList/preview.html`,
`components/RouteMap/preview.html`.

### Loadouts

A ship's loadout: one table of slots, the calculated values beside it.

- **Slot table** `.slot-table` — one `section.slot-group` per category (Waffen, Raketen und Torpedos,
  Verteidigung, Energie und Kühlung, Antrieb, Systeme, Lackierung) with its `h2.slot-group__title`
  on the bar surface over the 2 px orange rule, then `ul.slot-list` with one `li` per slot. Slots
  below a slot stand in a further `ul.slot-list` inside the same `li`, up to three levels deep; the
  nesting sets the indentation and says it to a screen reader.
- **Row** `.slot-row` — `button.slot-row__main` (`aria-expanded`, `aria-controls`) with the
  `chevron-right` icon, which turns when open, then `.slot-row__slot` (muted), `.slot-row__part`
  (bold; `--fixed` regular; `--empty` „Leer"), the marks as chips in a `.chip-line` and two key
  values in `.slot-row__values`. Behind it *Ändern* as `.btn.btn-ghost.btn-xs`, labelled with its
  slot. `.is-set` marks an own entry with an orange edge, `.is-stale` a part the game data no longer
  knows with a yellow one; a chip always says the same in words („Geändert", „Nicht mehr in den
  Spieldaten").
- **Fixed part** — carries the chip „Fest" and no button; its changeable slots follow below it.
- **Equal neighbours** — three or more equal slots without slots of their own are one row
  („Rakete 1–12", „12 × Ignite II") with *Alle ändern*; opening it lists them.
- **Open row** `.slot-detail` — a tile below the row, in place: `.slot-detail__actions` with
  *Teil wählen* (outline, `swap`), *Slot leeren*, *Standard*, *Übertragen*, then
  `.slot-detail__fields` with labelled fields and one `.quality-block` per recipe position (label,
  range, number). Several rows may be open.
- **Without a slot** — „Einträge ohne Slot" and „Notizen ohne Slot" are a `.card` each above the
  table: `.choice-list` › `.choice-tile` with *Übertragen* and *Entfernen*. The card is absent when
  there is nothing in it.
- **Narrow** — below 600 px of the table's own width a row stacks slot, part, marks and values and
  indents by 12 instead of 22 px a level. Its buttons are 44 px high on touch.
- **Read only** — the same table without *Ändern* and without the actions and fields.
- **Values beside the table** `.loadout` › `.loadout__grid` — the slot table and
  `aside.value-panel`, 370 px wide, which stays in view while the table scrolls and scrolls in
  itself when it is taller than the screen. `.value-panel__body` holds groups of
  `h3.value-list__title` and `dl.value-list` › `div.value-line`: the name, the
  `.value-line__value` and the difference to the compared loadout as `.value-delta`, green
  `.is-better`, red `.is-worse`, muted when unchanged. More is not always better (power draw), so a
  coloured difference also says „besser" or „schlechter" for a screen reader.
- **Value bar** — below 980 px of the loadout's own width, so on phones, tablets and in a narrow
  dialog, the same panel is a bar at the bottom edge, above the tab bar and the save bar:
  `button.value-panel__toggle` (52 px, `aria-expanded`, `aria-controls`) shows damage and shield and
  opens the body upwards, at most 62 % of the screen high. Beside the table the button is hidden and
  the body always open. In a dialog the bar ends the body, which drops its bottom padding. The
  script publishes the bar's height without the opened values as `--krt-value-bar-height`: on the
  root for a page, on the `.krt-modal-body` for a dialog, 0 while the panel stands beside the
  table (see Scroll reservation). The opened values close with Escape and when the focus moves
  into the table, so they never cover the focused part. Firefox does not scroll a part that is
  already partly visible, so there the closed bar can cover it up to its own height; it is never
  covered in full.

Specimens: `components/SlotTable/preview.html`, `components/ValuePanel/preview.html`.

### Einsatz overview

The participant-facing overview of an Einsatz, readable in ~10 s:
`.status-badge` (+ `status-planned/-active/-briefing/-completed/-cancelled`) is the
page-level lifecycle marker (louder than the row-level `.status-pill`);
`.attendance` / `.attendance-meter` shows registered vs. checked-in (participation is
open-ended — no maximum, no slots, no name list; green = eingecheckt, gray = ausstehend);
`.ablauf` / `.step` (+ `--done` / `--now`) renders the run order as a numbered `<ol>`
checklist. One `.btn--cta` („Anmelden") in the header only. The briefing „Mission auf
einen Blick" is a fixed 6-field table: Ziel (max 250), Teamspeak, Serverjoin,
Treffpunkt, Dauer (= Ende − Teamspeak), Einsatzleiter.
Specimen: `components/EinsatzOverview/preview.html`.

### Bank

`.kpi-total` (+ `--inset` inside a panel) / `.kpi-card` (+ `--closed`, `--inset` inside a panel, `.kpi-value`, `.kpi-delta--pos/--neg`; sparkline
= server-rendered inline SVG), `.holder-row` / `.holder-bar` / `.holder-sum` and
`.stack-bar` + `.stack-legend` (custody per holder, sums to the balance),
`.matrix-flag(.on)` + `tr.is-inert` (permission matrix — the row's existence is the view
right) and `.krt-modal .confirm-input` (type-to-confirm, only for wipe-reset-grade actions).
Specimens: `components/KpiCard/preview.html`, `components/BankPatterns/preview.html`.

### Filters, search, inputs

- **Filter row** `.search-form`: columns aligned via `align-items: flex-end`, label columns
  (`:has(> label)`) have a fixed height, `.datetime-split-inputs` pairs date + time,
  `.search-form-flex-1` lets the text search dominate; `select.association-select`
  (inventory assignment dropdown, orange border). Specimen: `components/FilterBar/preview.html`.
- **Multi-select** `.multi-select-*` (checkbox filter), **autocomplete** `.autocomplete-items`
  and **searchable combobox** `.krt-combobox*` (type-to-filter with `<mark>` matches,
  flip-up `--above`, notice rows, `__option--clear`, `__label`).
  Specimen: `components/FilterSearch/preview.html`.
- **Chip picker** `.chip-picker` — several values from a long list (the ship types a text names):
  the chosen values as `li.chip.chip--data.chip-picker__chip` in a `ul.chip-picker__chips` that
  names what they belong to (`aria-label`), each with an icon-only `.chip-picker__remove`
  (`close`, `aria-label` + `title` „… entfernen"; the same 22 px button as `.filter-chip__remove`),
  then a `.krt-combobox` that adds one. The search takes the rest of the row (at least 14rem) and
  wraps under the chips when they fill it; with nothing chosen it stands alone. The chips are
  values, not filters, so they are `.chip--data`, never the orange `.filter-chip`. Adding or
  removing a value updates the chips in place. Specimen: `components/ChipPicker/preview.html`.
- **Empty choice** `select.select--placeholder` — a select whose empty option (`value=""`) means
  „no value yet" („Nicht erfasst") shows that option like an input's placeholder while it is
  chosen: Grau 2 text, italic. The open list keeps every option upright in Grau 1. A select whose
  empty option is a real choice („Alle") stays without the class.
- **Number inputs** keep their up/down buttons as a separate block: `--space-2` (8 px) gap
  between the value and the buttons, a Grau-2 divider, buttons 1.5rem wide, orange on hover.
  The value never touches the buttons. Firefox shows no spinner (arrow keys still work).
- **Form hint** `.form-hint` — one muted line under the field it explains (`--color-gray-2-text`,
  `--fs-xs`, `--space-2` above, ≤ 80ch), tied to the field by `aria-describedby`. When the hint
  explains a state of the chosen value, `.form-hint--status` leads with that state's `.chip` in
  its own tone (a concept ship: `.chip.chip--warning` „Konzeptschiff", then what follows from it,
  „Nicht flugbereit: …"); chip and text wrap as one row with a `--space-2` gap. One chip per hint,
  shown only while the value has that state (the hint carries `hidden` otherwise). It stays a hint:
  no frame, no fill, never an `.alert`. Specimen: `components/FormHint/preview.html`.
- **SCU hint** `.scu-hint` + `.scu-hint__bubble` — the inline-help idiom („?" disc → HUD tooltip).
  The bubble opens above the disc with its arrow pointing down; `.scu-hint__bubble--below` opens it
  under the disc, arrow on top, where there is no room above. The bubble overlays the page: no
  table, scroll container or dialog edge cuts it off (the Basetool anchors it to the viewport).
  Specimen: `components/FilterSearch/preview.html`.

### Feedback & presence

- **Confirm dialog** — `showKrtConfirm` replaces `window.confirm()`: a native dialog
  (`.krt-confirm-overlay/-dialog/-title/-message/-actions`, z-index 10000, column-reverse
  on mobile). It opens with the focus on the cancel button, so two quick presses of Enter
  delete nothing; Escape cancels. Specimen: `components/ConfirmDialog/preview.html`.
- **Toast** `.notification-toast` (+ `.error-toast`) — panel surface, corner brackets + bloom.
  Specimen: `components/Toast/preview.html`.
- **Loading** `.krt-loading-indicator` + `.krt-spinner`; **presence** `.krt-presence-indicator`
  (pulsing dot + count) and the fixed `.krt-livesync-pill` (bottom right, above the footer and
  the tab bar, raised by `--krt-form-actions-height` over a sticky form action bar and by
  `--krt-value-bar-height` over the value bar) — awareness only,
  never blocks input. Specimen: `components/Presence/preview.html`.
- **Rendered Markdown** `.markdown-content` for server-rendered user prose.
  Specimen: `components/MarkdownContent/preview.html`.
- **Status banner** `.krt-maintenance-banner` (`__text`, `__reload`) — one fixed notice centred
  under the header on the topmost layer, so it stays above an open dialog; `role="status"`. It is an
  alert in shape (tile, `#2A3038` frame, 4 px stripe in the state's hue, 8 px radius) with a plain dark
  separation shadow like the live-sync pill, sentence-case text and a ghost icon-only close. Its
  `data-state` picks the tint: `down` warning with the `warning` icon (the tool is unreachable,
  input stays), `back` success without an icon (it answers again, hides itself), `updated` info with
  the `info` icon in `--color-info-text` (a release replaced the page's version). `updated` carries
  the notice's one suggested action, *Neu laden*, an outline button with the `reset` icon; the
  filled CTA stays the page's own. Awareness only, never blocks input.
- **Restore offer** `.alert.alert-info.krt-draft-offer` (`__text`, `__actions`) — offers unsaved
  input back: the text, then *Verwerfen* (ghost, text only) and *Wiederherstellen* (outline with the
  `reset` icon), so a form's filled CTA stays its one primary action. A form shows it above its
  fields; for a dialog the page shows it below its page head and tabs and names the dialog.
  Specimen: `components/StatusBanner/preview.html`.

### App chrome

- **Header** — sticky on every page, bar surface, 2 px orange bottom rule; quick-access trigger
  and bell inside it (see Navigation); in admin mode (`body.admin-mode`) the rule is Zierfarbe
  dunkel and `.admin-mode-chip` names the context.
- **Footer** `.krt-footer` (+ `-links/-meta/-github/-version`) — fixed, bar surface, one row;
  legal links, Handbuch, Star-Citizen-Links, GitHub mark, build version. Up to 768 px wide or
  500 px high (a phone held sideways) it follows the content instead. `--krt-footer-height` is what
  it covers of the window's lower edge, so `0` where it follows the content; `<main>` reserves it.
  Hidden on phones while the tab bar shows.
- **Scroll reservation** — the root's `scroll-padding-block` keeps whatever a page scrolls
  into view, focuses or jumps to clear of the chrome: `--krt-header-height` at the top;
  `--krt-footer-height` + `--krt-tabbar-height` + `--krt-form-actions-height` (the tallest
  sticky form action bar on the page) + `--krt-value-bar-height` (the value bar of a loadout) at
  the bottom. An element's own `scroll-margin` holds
  only the gap beyond that.
- **Fan-Kit band** `.krt-fankit-band/-logo/-disclaimer/-official` — Star Citizen Fan Kit compliance
  at the end of the home `<main>`: the unchanged logo beside the Agreement notice (verbatim English,
  ≥ 10 pt) and as tall as it, the official site link below. The notice wraps to four lines at the
  reading measure and to five on a band of 37–43 rem; below 37 rem the logo keeps four lines and
  aligns with the top of the notice.
  Asset: `assets/made-by-the-community.png`.

Specimen: `components/AppChrome/preview.html`.

### Button icons

One hand-curated SVG sprite (`assets/krt-icons.svg`; in the app `fragments/icons.html`) —
no icon library (the CSP forbids CDNs). 24×24, stroke-only, `stroke-width: 2`, round
caps, `fill: none`, `currentColor`; used as `<svg class="krt-icon"><use href="#krt-icon-NAME"/></svg>`
(1em; `.krt-icon-lg` 1.5em, `.krt-icon-xl` 2em).

- **Navigation icons** (`wedge`, `crate`, `swap`, `users`, `bank`, `database`, `gear`, `shield`, `more`, `user`, `bell`, `eye-off`) mark navigation groups, rail entries and tab-bar slots; `star` (outline) and `star-filled` (same geometry, `fill: currentColor`) are the two states of a favourite toggle.
- **Icon + text** for primary, rare or ambiguous actions.
- **Add-line buttons** (`.btn-add-line` below a list, its `.btn-xs` twin in the section head) take
  `plus` + text; the twin's short label keeps the full label as `aria-label` + `title`.
- **Icon-only** (`.btn-icon`, 32×32) for repeated row actions with a universal meaning
  (edit, trash, check-in, check-out, bookout, close) — always with `aria-label` + `title`.

Rules of thumb: repeated + universal + labelled → icon-only; primary, rare or ambiguous →
icon + text; when in doubt, keep the text. One icon per button, always left of the label; the
same action uses the same icon everywhere; „Abbrechen“ carries no icon (a ghost text button,
so it is never mistaken for close). Destructive icon-only actions use `.btn-quiet-danger` and a
confirm dialog. A new icon is a new `<symbol>` in the sprite, never an icon library.

| Action (i18n example) | Icon | Mode |
| :-- | :-- | :-- |
| Speichern (`general.save`) | `save` | icon + text |
| Löschen (`info.delete`) | `trash` | icon-only in a row, icon + text in a footer |
| Bearbeiten (`members.edit`) | `edit` | icon-only in a row |
| Anmelden (`mission.participant.add`) | `user-plus` | icon + text |
| Check-In / Check-Out (`mission.participant.checkin` / `.checkout`) | `login` / `logout` | icon-only in a row |
| Ausbuchen (`inventory.bookout`) | `bookout` | icon-only in a row |
| Hinzufügen, Neuer Eintrag, Schiff hinzufügen | `plus` | icon + text |
| Material hinzufügen / Item hinzufügen (`orders.create.addMaterial`, `orders.create.item.add`) | `plus` | icon + text: `.btn-add-line` below the list, `.btn-xs` „Material" / „Item" in the section head |
| Weiteren Eintrag hinzufügen (`inventory.input.entry.add`) | `plus` | icon + text: `.btn-add-line` below the list, `.btn-xs` „Eintrag" in the section head |
| Zurück (`general.back`) | `arrow-left` | icon + text |
| Details (`general.details`) | `eye` | icon + text, or icon-only in a row |
| Öffnen (external) | `external-link` | icon + text |
| Jetzt (`general.now`) | `clock` | icon + text |
| Bestätigen (`*.confirm`) | `check` | icon + text |
| Abbrechen (`general.cancel`) | — | text only (ghost) |
| Wiederherstellen (`draft.offer.restore`) | `reset` | icon + text (outline) |
| Neu laden (`frontend.maintenance.reload`) | `reset` | icon + text (outline) |
| Filtern / Filter zurücksetzen | `filter` / `filter-off` | icon + text |
| Suche (`general.search`) | `search` | icon + text |
| Home-Location setzen | `map-pin` | icon + text |
| Übergabe protokollieren | `clipboard-check` | icon + text |
| Herunterladen / Import | `download` / `upload` | icon + text |
| Sammelübersicht | `list` | icon + text |
| Entfernen (clear a field) | `minus` | icon + text |
| Ort auf der Sternenkarte zeigen | `starmap` | icon-only behind the name (`.place-map`) |
| Kartenansicht und Ebenen | `layers` | icon + name of the view |
| Kopieren (a loadout, a link) | `copy` | icon + text |
| Teilen / Freigabe (a loadout by code) | `share` | icon + text |
| Messen / Von hier messen (starmap) | `ruler` | icon + text, icon-only in the head of the details on a phone |
| Route auf der Karte zeigen | `route` | icon + text |
| Schließen (dialog ✕) | `close` | icon-only |

Specimens: `components/IconSet/preview.html`, `components/Iconography/preview.html`.

---

## Content fundamentals

- **Voice & tone.** Functional, military/technical, terse. The UI speaks plainly
  ("Add Ship", "Log Handover", "Mark as read"); **system/error states lean into the fiction**:
  - 403 → *"Access Denied — Insufficient security clearance. This incident has been logged."*
  - 404 → *"Signal Lost — The requested coordinates are invalid or the sector has been redacted."*
  - 500 → *"System Malfunction — Critical system failure detected. Technical personnel notified."*
  - Error CTA: *"Return to Base."*
- **Person.** Addresses the user as **you**. Confirmations are matter-of-fact: *"Ship successfully added."*
- **Casing.** Buttons, box and section titles, table headers, small field caps and nav group
  heads are **UPPERCASE**; headings (`h1`–`h6`), form labels and body/help text use sentence
  case. Status enums: `PLANNED`, `ACTIVE`, `COMPLETED`, `CANCELLED`.
- **Buttons.** Imperative verbs. Destructive actions always confirm ("Really delete ship?").
- **Bilingual & domain-loaded.** German is primary; Staffel, Spezialkommando/SK, Auftrag,
  Raffinerie, Lager keep their German names. Star Citizen jargon is assumed (SCU, UEX, LTI).
- **Numbers.** Integers with thousands separators; buy prices red with `−`, sell prices green with `+`.
- **No emoji.** Warnings use `⚠`; the page-level `.status-badge` carries a small square dot.
- **Vibe.** An operator at a console on a capital ship — efficient, a little classified, never playful.

---

## Visual foundations

- **Palette.** `#0D0F12` canvas, `#1A1E24` boxes, `#20252C` tiles, `#14171C` bars, text
  `#D7DADE`. One accent — house orange `#E77E23` — for the primary action, focus, standalone
  links and the box-title mark; headings are Grau 1, links in running text gray and underlined.
  Department/semantic hues appear only as tags, row tints and status.
- **Type.** One typeface: **Lato**. Headings bold 700 in Grau 1, sentence case, no tracking.
  Body Lato Light 300, Bold 700 for emphasis/labels, Grau 1.
- **Backgrounds.** Flat canvas (the starmap alone lays a star field on it); no photographic heroes in-app. Optional technical markers:
  a faint orange 24 px HUD grid, a soft radial orange bloom (login). The `.greeting`
  banner fades panel → transparent; gradients are otherwise avoided.
- **Containers.** `.list-panel` / `.card` are boxes (`#1A1E24`, `#2A3038` frame, 10 px), tiles
  inside them `#20252C` at 8 px, box titles a title bar with a 36 px orange mark (Design 3.0).
  The signature **`.hud-box`** keeps its two diagonal orange corner brackets (top-left,
  bottom-right, 18 px, following the rounded corner) — the Basetool's frame mark; the website
  uses corner brackets only around the image of its alert-status notice.
- **Radius.** 10 px boxes, 8 px tiles, 6 px controls, 4 px inner elements (see Rule 5); pills
  only for squadron badges and the bell; circles for radio and dots; square table cells and
  accent bars.
- **Borders.** Frames and dividers `1px #2A3038`; control borders `1px #8F9399`; accent
  borders `1px #E77E23`; table heads and the page header on a **2 px orange** rule; box titles
  on a `#2A3038` rule with a 36 × 2 px orange mark; status labels with a tinted 1 px frame;
  alerts with a `#2A3038` frame and a 4 px stripe in the status hue on the left.
- **Elevation.** No soft drop shadows for depth. The only glow is the orange bloom —
  `--glow-primary` (focus, CTA) and `--glow-primary-lg` (toasts, modals). Drawers and
  dropdowns use plain dark shadows for separation.
- **Hover.** Orange elements lighten to `#EEB64B`; non-CTA buttons and segments fill to
  `#454E5A` with white text; tiles and table rows on a box fill to `#272D35` (on a tile
  `#2C323A`); navigation links and links in running text turn orange.
- **Links.** A link in running text (a paragraph, hint, alert or rendered Markdown) is
  `--color-link` `#A8AEB7` and underlined, orange on hover; the underline is the cue that colour
  alone cannot give (1.6 : 1 against Grau 1). Standalone links, navigation and row links keep
  their component style.
- **Focus.** `:focus-visible` → 2 px orange outline, 2 px offset (white on the orange CTA).
- **Motion.** `0.2s` color/background transitions; sidebar drawer `0.4s
  cubic-bezier(0.4,0,0.2,1)`; toast translate + fade `0.5s`. No bounces or parallax;
  `prefers-reduced-motion` neutralizes all motion.
- **Scrim & blur.** The drawer scrim is black at 80 % + `backdrop-filter: blur(4px)`; the
  dialog overlay (`.krt-modal-overlay`, also the quick access) uses `blur(2px)`. There is no
  floating context chip any more: the org unit is switched in the drawer or the rail's avatar
  flyout.
- **Tables.** Box body, uppercase Grau-1 headers on the bar surface with a 2 px orange
  under-rule, zebra `--table-stripe-bg` (`#1E2329`) on every second visible row, row hover
  `--table-row-hover` (`#272D35`); on a tile the tile pair `#242930` / `#2C323A`; inside a
  padded card the table takes `--surface-inset`. List pages use `.data-table` (see List table).
- **Scrollbars.** 12 px (`.scroll-thin` 8 px), track on the panel with a leading
  hairline, thumb `#8F9399` → `#EEB64B` on hover → `#E77E23` while dragging; buttons
  suppressed. Wrap regions in `.hud-scroll` + `.scroll-y/-x/-both`; `.scroll-accent` for
  log/console panes. Firefox via `scrollbar-color`.
- **Layout.** Sticky header; navigation as drawer (320 px), icon rail (64 px) or pinned
  sidebar (300 px) on desktop and a tab bar on phones (see Navigation); fixed footer, in low
  windows at the end of the content (see App chrome); the active org unit is chosen in the drawer's
  context zone. Content ≤ 1200 px (`--content-max`), list
  pages up to 1600 px (`--content-max-data`), forms ≤ 760 px (`--content-max-form`), side gutter
  `--page-gutter`, paragraphs ≤ 80ch, touch targets ≥ 44 px.
- **Logos.** The brand mark is the **wedge-through-ring** (planet ring + four-point star +
  star-destroyer triangle): `assets/krt.webp`, `assets/krt-favicon.webp`,
  `assets/Kartelllogo.jpg` (full lockup on `#282828`). App marks: `assets/basetool-*.svg/png`.
  Logos appear only in orange `#E77E23`, white or black.

---

## Interaction & responsive rules

- **Hidden parts.** The `hidden` attribute hides every element, whatever `display` its class sets: one
  rule in `colors_and_type.css` (`[hidden]`, except `hidden="until-found"`) holds for all components.
  A script or template toggles the attribute alone; neither a component nor a page adds a rule.
- **No native browser dialogs.** Never `confirm()`, `alert()` or `prompt()` — use
  `showKrtConfirm`, `.krt-modal` and `.notification-toast`.
- **Department colors are semantic** — only where that department applies, never as decoration.
- **Responsive across four classes:**

  | Class | Width | Rules |
  | :-- | :-- | :-- |
  | Smartphone | ≤ 768 px | touch-first; 44 px targets; single column; 56 px header + tab bar; list tables stack (`.data-table--stack`), other wide tables scroll inside their box |
  | Tablet | 768–1024 px | touch-first; 44 px targets; collapse multi-column grids; drawer only |
  | Desktop | 1024–1600 px | auto-fit card grids; drawer, icon rail (≥ 1025 px) or pinned sidebar (≥ 1280 px) |
  | Ultra-wide | 1600 px+ | text capped at 80ch; content column ≤ 1200 px |

- **Scrolling sideways.** The page never does. Inside their own box these may: `.tab-nav`,
  `.krt-segmented`, the path `.map-crumbs`, the filter chips on the map on a phone, the fields of
  `.route-maps` up to 768 px, a wide table or log in `.hud-scroll.scroll-x` / `.scroll-both` and a
  code block in `.markdown-content`.
- **i18n.** Every user-visible string comes from `messages*.properties` (German default,
  English complete); no hardcoded text in templates, JS or Java. Umlauts in `.properties`
  are `\uXXXX`-escaped. German compounds run long — don't pin label widths.
- **Typeface.** Lato only, self-hosted WOFF2 (TTF fallback); no Google Fonts or CDNs at runtime.

---

## Scope

This system serves one product: the **Profit Basetool web app** (`krt-profit/basetool`,
`frontend/.../static/css/`, class names 1 : 1 with this system) and its **Keycloak login
theme**, which mirrors the tokens in `keycloak/krt-keycloak-tokens.css`.

---

## Tokens & files

- **One source for every value:** colors, type sizes/weights, tracking, line height,
  spacing, layout widths and breakpoints, the stacking layers (`zIndex`), radii, glows and the
  Lato `@font-face` live in [`tokens.json`](tokens.json) and compile to [`tokens.css`](tokens.css).
  Token name = CSS variable without `--`. Every `z-index` goes through a `--z-*` token. The
  breakpoint and nav-width tokens document values that media queries and the shell use literally
  (`--krt-nav-width`, `--krt-tabbar-height` are runtime variables in `krt-components.css`).
- [`colors_and_type.css`](colors_and_type.css) imports `tokens.css` first and adds what
  cannot be a token: composite borders (`--border-hairline`, `--border-accent`,
  `--border-heading`), `--measure: 80ch` and the element defaults.
- [`krt-components.css`](krt-components.css) — the component layer.
- [`components/bundle.css`](components/bundle.css) — self-contained stylesheet (no
  `@import`) = `colors_and_type.css` without its import + `krt-components.css`.
  Edit the two sources, then regenerate it. Load order: `tokens.css` → `components/bundle.css`.
- **To adopt the system, copy `tokens.css` + `colors_and_type.css` + `krt-components.css`
  together** (plus `fonts/` and `assets/`).

| Path | What |
| :-- | :-- |
| `tokens.json` / `tokens.css` | all design tokens |
| `colors_and_type.css` | composite borders, `--measure`, element defaults |
| `krt-components.css` | component CSS |
| `components/<Name>/preview.html` | specimen cards; helper styles in `preview/_card.css` |
| `fonts/` | Lato Thin → Black, each + italic (WOFF2 + TTF) |
| `assets/` | brand mark, lockup, favicon, Basetool logo (SVG + PNG 16/32/64/512), icon sprite, starmap symbol sprite, Fan-Kit logo |
| `keycloak/` | Keycloak theme token mirror and notes |
| `ui_kits/basetool/` | interactive recreation of the app in Design 3.0 with the current shell (header, drawer, page heads, list tables; see its README) |
| `uploads/KRT_Styleguide_V2.pdf` | Corporate Design Manual (logo, typeface, department colours) |
