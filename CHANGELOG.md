# Changelog

## 1.14.0

- `Avatar`: opt-in `look` (`backgroundColor`, `color`, `fontWeight`) instead of the tint picked from the name. Story `AvatarLook.showcase.tsx`.
- All text takes `theme.typography.textFont` when the theme sets one; without it nothing changes.
- Peer `@dloizides/ui-feedback` is now `>=1.41.0`, which holds the shared text part and corner helper.

## 1.10.0

- Tooltip: the look A tip (INFO-TIP-SHARED-1) on any child, on hover, keyboard focus or long press.
- Popover: a panel on the shared menu surface (D-MC-POPOVER-SURFACE), placed by its anchor, Esc and outside press close it and refocus the anchor; useHoverPin for hover-then-pin; placePopover, popoverSurface.
- DisclosureButton and ExpandArrow: look D wash (D-MC-1101), fleet focus ring, the shared arrow, wash held while open.
- New peers: @dloizides/ui-motion >=1.7.2, @dloizides/design-tokens >=1.26.0.

## 1.9.0

- `InfoTip`: on web a text longer than the screen has room for is capped to the larger side and scrolls, so the tip never runs off the viewport. The trigger now carries `aria-expanded` and, while open, `aria-describedby` pointing at the tip. No prop changes. Story `InfoTipLongText.showcase.tsx`.
- `InfoTip`: with a keyboard, Tab moves into a text that scrolls, so the arrow keys scroll it; Tab goes on from there, Shift and Tab or Escape goes back to the `?`.
- Peers `react` and `react-dom` are now `>=18.0.0`: `InfoTip` uses `useId`.

## 1.8.0

- `InfoTip`: a primary `?` ring that fills when open, and a dark tip with a caret that lifts in (still with reduced motion); new `text`, `title` and `placement` props.

## 1.7.0

- InfoTip: on web the open tip renders in a fixed layer portalled to the document body, placed from its trigger, flipped above when the room below is short and kept inside the viewport, so no chart or card paints over it.

## 1.6.0 — 2026-11-28

- `ImageChoiceCard`: a radio-style choice card with a picture slot (image URL or fallback node), title, description and an optional link action; theme colours from `useUi`.

## 1.5.1 — 2026-11-26

- Release fix: the `@dloizides/ui-feedback` devDependency comes from the registry (^1.28.0), so the CI release resolves it; ships the 1.5.0 `InfoTip`.

## 1.5.0 — 2026-11-26

- New `InfoTip`: a 44x44 trigger (an (i) glyph or custom children) that shows a themed tooltip on hover, focus or press; Esc or an outside press closes it.

## 1.4.1 — 2026-09-27

- `deriveInitials` skips punctuation-only joiner words: "Jimmy & Ismini" -> "JI", not "J&".

## 1.4.0 — 2026-09-27

- Export `deriveInitials` (the Avatar initials rule) from the package index, so apps stop re-implementing it.

## 1.3.0 — 2026-08-02

- Added `<Avatar />` — a themed, circular monogram avatar (RN-web + native) for CRM screens (contacts table, contact-detail header, activity timeline) and any product needing a compact person/organisation identity.
  - Derives up to two uppercased initials from `name` (unicode/emoji safe; `"?"` fallback for empty names).
  - Deterministic background tint keyed off `name`, chosen from the app's `@dloizides/ui-feedback` theme swatches (`palette.*['500']` + `semantic.*['500']`); ink is whichever theme neutral (`colors.text` / `colors.background`) contrasts better. No hardcoded colours.
  - Optional `imageUrl` fills the circle with a photo; initials remain the fallback.
  - `testID` + `accessibilityLabel` (the name) + `accessibilityRole="image"`.
- Added `@dloizides/ui-feedback` and `react-native` as (optional) peer dependencies for the themed RN primitives; `<PoweredByFooter />` is unaffected.

## 1.0.0 — 2026-05-01

- Initial release.
- `<PoweredByFooter />` portfolio-wide attribution component with `hide` and `complianceMode` props.
