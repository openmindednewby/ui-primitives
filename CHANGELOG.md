# Changelog

## 1.7.0

- InfoTip: on web the open tip renders in a fixed layer portalled to the document body, placed from its trigger, flipped above when the room below is short and kept inside the viewport, so no chart or card paints over it.

## 1.6.0 — 2026-11-28

- `ImageChoiceCard`: a radio-style choice card with a picture slot (image URL or fallback node), title, description and an optional link action; theme colours from `useUi` (KEFI-TPL-1 A).

## 1.5.1 — 2026-11-26

- Release fix: the `@dloizides/ui-feedback` devDependency comes from the registry (^1.28.0), so the CI release resolves it; ships the 1.5.0 `InfoTip` (KEFI-PPQ-1).

## 1.5.0 — 2026-11-26

- New `InfoTip`: a 44x44 trigger (an (i) glyph or custom children) that shows a themed tooltip on hover, focus or press; Esc or an outside press closes it (KEFI-PPQ-1).

## 1.4.1 — 2026-09-27

- `deriveInitials` skips punctuation-only joiner words: "Jimmy & Ismini" -> "JI", not "J&" (KEFI-PEOPLE-1 T21).

## 1.4.0 — 2026-09-27

- Export `deriveInitials` (the Avatar initials rule) from the package index, so apps stop re-implementing it (KEFI-PEOPLE-1 T21).

## 1.3.0 — 2026-08-02

- Added `<Avatar />` — a themed, circular monogram avatar (RN-web + native) for the finreg CRM (contacts table, contact-detail header, activity timeline) and any product needing a compact person/organisation identity.
  - Derives up to two uppercased initials from `name` (unicode/emoji safe; `"?"` fallback for empty names).
  - Deterministic background tint keyed off `name`, chosen from the app's `@dloizides/ui-feedback` theme swatches (`palette.*['500']` + `semantic.*['500']`); ink is whichever theme neutral (`colors.text` / `colors.background`) contrasts better. No hardcoded colours.
  - Optional `imageUrl` fills the circle with a photo; initials remain the fallback.
  - `testID` + `accessibilityLabel` (the name) + `accessibilityRole="image"`.
- Added `@dloizides/ui-feedback` and `react-native` as (optional) peer dependencies for the themed RN primitives; `<PoweredByFooter />` is unaffected.

## 1.0.0 — 2026-05-01

- Initial release.
- `<PoweredByFooter />` portfolio-wide attribution component with `hide` and `complianceMode` props.
