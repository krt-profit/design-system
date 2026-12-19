# Keycloak pages — KRT design guidance

How the Keycloak login, account-console and all auth flows (OTP, reset, verify,
consent, errors) must look so the SSO redirect feels like the same product as the
Profit Basetool. Keycloak ships PatternFly; our job is to **override** it into the
KRT HUD aesthetic, not to restyle from scratch.

Source of truth: this skill's `colors_and_type.css` / `krt-components.css`. The
Keycloak themes can't `@import` the app CSS (isolated resource path), so they
**mirror** the tokens — see `krt-keycloak-tokens.css` (drop-in `:root` + fonts +
body). Target look: `components/KeycloakLogin/preview.html` (open it).

In-repo theme: `keycloak-theme/krt-theme/` (`login/` + `account/`), parent
`keycloak`, default locale `de` (also `en`).

---

## Principles

1. **One identity across the redirect.** Same orange `#E77E23`, `#0D0F12` canvas (Design 3.0),
   Lato throughout (headings bold in sentence case), 10 px card / 6 px control corners, HUD
   corner brackets. A user bounced to Keycloak for SSO should not notice a visual seam.
2. **Override PatternFly, don't fight it twice.** Neutralise PF with its own CSS
   variables (`--pf-*--BackgroundColor`, `--pf-global--primary-color--100`, …) AND
   a selector fallback. Always cover v5 **and** v6 prefixes (`pf-v5-`, `pf-v6-`,
   legacy `pf-c-`) — Keycloak upgrades PF between releases.
3. **Kill the default chrome.** Remove PF's blue focus rings, white cards, the
   background grid/image, pseudo-element borders (`::before`/`::after`) and bright
   menu-toggle fills. Replace with KRT surfaces + hairlines + brackets.
4. **Action hierarchy applies here too.** Exactly one filled orange primary per
   screen (Sign in / Submit / Save). Secondary/Cancel = orange **outline**.
   Standalone links = orange text; a link inside a sentence is gray and underlined. Don't fill
   two buttons.
5. **Semantics, not brand color, for state.** Validation errors are
   `--color-danger-text` (red), success `--color-success-text`. **Never** show errors in the
   brand orange.
6. **Accessibility.** Keep a visible keyboard focus state (orange border/glow);
   never strip focus to nothing. Maintain 44px targets. Labels stay readable:
   muted `#9AA1AB` (6.4 : 1 on the card), uppercase.

---

## Component specs

**Card / form container**
- `background: #1A1E24`; `border: 1px solid #2A3038`; `border-top: 3px solid #E77E23`.
- HUD corner brackets top-left + bottom-right (2px orange, 15px), via
  `::before`/`::after`. `box-shadow: 0 0 20px rgba(231, 126, 35,0.10)`.
- `max-width: 450px`, `padding: 40px`, centered; `border-radius: 10px` (`--radius-box`); the
  brackets follow the rounded corners.

**Headline** — `#kc-page-title` / `h1`: Lato bold, Grau 1 `#D7DADE`, sentence case, no
tracking, centered (as the app's headings). Optional brand mark (`krt.webp`, ~84px) above it.

**Inputs** — `#14171C` fill (the bar, as the app's text fields), `1px #8F9399` border,
`2px #E77E23` bottom border, 6 px radius, Lato, `#D7DADE` text. Focus: border → orange + `0 0 8px rgba(231, 126, 35,0.25)`.
Placeholder: italic `#9AA1AB`.

**Buttons**
- Primary (`.pf-m-primary`, `#kc-login`, submit): filled orange, **black** text,
  Lato bold uppercase, 6 px radius, `min-height: 44px`, `box-shadow: var(--glow-primary)`.
  Hover → `--color-accent-light` (lighten). *(Not accent-dark.)*
- Secondary / Cancel (`.pf-m-secondary`, `#kc-cancel`, `.krt-button-secondary`):
  transparent, orange text, `1px` orange border. Hover → orange fill, black text.

**Checkbox / radio** — 2 px radius (radio round), `#2F3640` fill, orange border, orange tick
on check (black checkmark). 18px.

**Labels** — muted `#9AA1AB`, uppercase, `0.85em`, `+1px` tracking. Not orange.

**Errors** — field: red bottom border + `var(--glow-danger)`. Message
(`#input-error`, `.kc-feedback-text`): `--color-danger-text`, with a `⚠` glyph.

**Alerts** — the app's notice: tile `#20252C`, `1px #2A3038` frame, a 4 px stripe on the left in
`--color-danger-text` / `--color-warning-text` / `--color-success-text` / `--color-info-text`,
Grau 1 text, 8 px radius.

**Links** — standalone links (reset password, back to login): orange, hover → accent-light. A
link inside a sentence (`#kc-registration`, `#kc-info`): `#A8AEB7`, underlined, orange on hover.

**Locale selector** — top-right; surface fill + hairline + orange bottom-border;
dropdown is a dark hairline menu, items hover to orange fill / black text.

**Page background** — flat `#0D0F12` + soft top bloom. Still hard-reset the PF
background grid/image everywhere else.

---

## Templates to cover (don't forget the long tail)
`login.ftl`, `login-username/password`, `login-otp`, `login-reset-password`,
`login-update-password`, `login-verify-email`, `login-config-totp` (QR — keep the
`.krt-qr-wrapper` white box), `webauthn-*`, `login-oauth-grant` (consent),
`error.ftl`, `info.ftl`, `terms.ftl`, and the **account console** (nav, forms,
cards, page header). Every one inherits the rules above.

---

## Do / Don't
- ✅ Mirror tokens from `krt-keycloak-tokens.css`; cover `pf-v5-`+`pf-v6-`.
- ✅ One primary button per screen; outline for secondary.
- ✅ Errors in red, focus always visible.
- ❌ No Audiowide/Ethnocentric (Lato only), no corners rounder than 10 px, no PF blue, no
  white cards, no orange error text, no background grid.
