# DESIGN.md: "Gallery" (direction A)

The design language for עולם הידית והפרזול. A handle is treated like jewellery in
a quiet gallery, in the spirit of domicile.co.il: large product photography, a
warm stone backdrop, a serif voice, and a lot of air. We take the feeling, never
the code, images or copy.

**Why this direction:** the site's job is to make people who live far away want
to come to the showroom. The main audience is interior designers and homeowners
who are renovating; trade buyers (carpenters, kitchen makers) are the second
audience. A gallery suits the first, and the "Catalog" density below serves the
second.

Light mode only. Every colour pair below was measured (WCAG 2.x formula). The
site must meet WCAG 2.0 AA (IS 5568).

---

## 1. Colour

### Palette and roles

| Token            | Hex       | Role                                                          |
| ---------------- | --------- | ------------------------------------------------------------- |
| `paper`          | `#F6F3EE` | Page background (warm stone)                                  |
| `surface`        | `#ECE6DC` | Bands, image backdrops, the card photo area (linen)           |
| `field`          | `#FFFFFF` | Input and select backgrounds only                             |
| `ink`            | `#1A1F2B` | Main text, headings, outline buttons                          |
| `ink-muted`      | `#5E6370` | Secondary text: SKU, captions, hints, counts                  |
| `band`           | `#042040` | Logo navy: dark blocks, footer, the primary button            |
| `on-band`        | `#F6F3EE` | Text on navy                                                  |
| `accent-ink`     | `#00706F` | Deep teal: links, small accents, active filter, focus details |
| `accent-on-band` | `#5FD0D4` | Light teal: links and accents on navy                         |
| `accent`         | `#02A6AC` | Logo teal: the logo and decoration only, **never text**       |
| `brass`          | `#8A6A2F` | Thin rules, hover underlines, the "New" badge fill            |
| `line`           | `#D9D2C6` | Hairline dividers (decorative, not a control border)          |
| `line-strong`    | `#857F73` | Control borders: inputs, outline buttons, checkboxes          |
| `danger`         | `#A3261B` | Form errors                                                   |
| `stock-ok`       | `#2E6B3F` | "In the showroom" dot and text                                |

### Measured contrast

| Pair                                  | Ratio           | Allowed use                                               |
| ------------------------------------- | --------------- | --------------------------------------------------------- |
| ink on paper                          | 14.9            | any text                                                  |
| ink-muted on paper / surface          | 5.4 / 4.8       | small text                                                |
| band on paper · white on band         | 14.8 · 16.3     | any text                                                  |
| accent-ink on paper / surface / field | 5.4 / 4.8 / 5.9 | links, small text                                         |
| accent-on-band on band                | 8.9             | links and small text on navy                              |
| brass on paper                        | **4.54**        | **lines and hover states only, never body text or links** |
| white on brass                        | 5.0             | the "New" badge (bold 12px)                               |
| accent (logo teal) on paper           | **2.7**         | **logo and decoration only**                              |
| line-strong on paper / field          | 3.6 / 4.0       | control borders (needs 3:1)                               |
| line on paper                         | 1.4             | decorative dividers only                                  |
| danger on paper · stock-ok on paper   | 6.7 · 5.8       | text                                                      |

### Rules

- **One loud colour at a time.** The page is stone and ink. Navy carries the
  primary action and dark bands. Teal is for links and small signals. Brass is
  a hairline, never a fill (except the small "New" badge).
- No gradients, glassmorphism or tinted overlays on product photos. No text over
  photos or video.
- Meaning is never carried by colour alone: stock status always has text, and
  errors always have text plus an icon.

---

## 2. Typography

One serif voice for display, one clean sans for reading. Both families cover
Hebrew and Latin, so Hebrew and English pages look like the same store.

| Role                    | Font                 | Weights                                     |
| ----------------------- | -------------------- | ------------------------------------------- |
| Display and headings    | **Frank Ruhl Libre** | 400, 500 (600 for very small headings only) |
| Text, UI, prices, forms | **Assistant**        | 400, 600                                    |

Self-hosted with `next/font`. Only the display weights the page uses are
preloaded.

### Scale (rem, at a 16px root)

| Token     | Size / line height       | Font           | Use                         |
| --------- | ------------------------ | -------------- | --------------------------- |
| `display` | 3.5 / 1.05 (phone 2.5)   | Frank Ruhl 400 | Home hero only              |
| `h1`      | 2.75 / 1.1 (phone 2.125) | Frank Ruhl 500 | Page titles                 |
| `h2`      | 2 / 1.15 (phone 1.625)   | Frank Ruhl 500 | Section titles              |
| `h3`      | 1.375 / 1.25             | Frank Ruhl 500 | Card groups, category names |
| `lead`    | 1.25 / 1.6               | Assistant 400  | Intros, up to 60ch          |
| `body`    | 1 / 1.7                  | Assistant 400  | Running text, up to 70ch    |
| `ui`      | 0.9375 / 1.4             | Assistant 600  | Buttons, labels, navigation |
| `small`   | 0.875 / 1.5              | Assistant 400  | SKU, captions, hints        |
| `micro`   | 0.75 / 1.3               | Assistant 600  | Badges only                 |

- Prices, SKUs and measurements use `font-variant-numeric: tabular-nums`.
  Numbers inside Hebrew text get `dir="ltr"`.
- Headings: tracking −0.01em, `text-wrap: balance`. Paragraphs: `text-wrap: pretty`.
- No all-caps labels, no italics in Hebrew, and no faked bold.

---

## 3. Spacing

4px base. Use only these steps.

| Token | px  | Typical use                                          |
| ----- | --- | ---------------------------------------------------- |
| `1`   | 4   | icon to label                                        |
| `2`   | 8   | chip and badge padding                               |
| `3`   | 12  | gap inside a control                                 |
| `4`   | 16  | page gutter on phones, card text gap                 |
| `6`   | 24  | between form fields, the card grid gap on phones     |
| `8`   | 32  | the card grid gap on desktop, page gutter on desktop |
| `12`  | 48  | heading to content                                   |
| `16`  | 64  | between sections (Catalog density)                   |
| `24`  | 96  | between sections (Gallery density)                   |
| `32`  | 128 | home hero breathing room                             |

**Two densities**

- **Gallery** (home page, category intros, about, projects): 96–128px between
  sections, large photos, one idea per screen.
- **Catalog** (listing pages, search, product details below the fold): 48–64px
  between sections. SKU, price, finish and filters sit up front, because trade
  buyers know what they want.

Content width is 1280px maximum. Text columns are 70ch maximum.

---

## 4. Radius

| Token         | Value  | Use                                                                    |
| ------------- | ------ | ---------------------------------------------------------------------- |
| `radius`      | 2px    | Everything: buttons, inputs, cards, images, dialogs                    |
| `radius-full` | 9999px | Only round things: finish swatches, status dots, the video play button |

There are no pill-shaped buttons or chips.

---

## 5. Shadows and depth

- **Cards and sections have no shadow.** Depth comes from the stone, linen and
  navy blocks and from hairlines.
- **Floating layers only** (menus, dialogs, the filter drawer, the phone action
  bar) get one soft shadow, tinted toward the stone colour:
  `0 12px 32px rgba(58, 46, 30, 0.14)`.
- Product photos carry their own soft studio shadow (from the photo itself), never a CSS one.

---

## 6. Components

**Touch targets:** every interactive element is at least **44×44px**; buttons
and inputs are **48px** tall. Carpenters browse on phones at job sites.

**Focus:** a 2px `band` outline, 3px offset, on every focusable element. On navy
it is `on-band`. Never remove focus without a visible replacement.

### Buttons

| Variant   | Look                                              | Use                                                                   |
| --------- | ------------------------------------------------- | --------------------------------------------------------------------- |
| Primary   | `band` fill, `on-band` text, 2px radius           | The one main action per view (WhatsApp stock check, "to the catalog") |
| Secondary | transparent, 1px `ink` border, `ink` text         | Call, directions, "add to my list"                                    |
| On navy   | transparent, 1px `on-band` border, `on-band` text | Secondary actions inside navy bands                                   |
| Text link | `accent-ink`, underline 1px, offset 4px           | "All products", inline links                                          |

- Size: 48px tall, 20px inline padding, `ui` type. The small size is 44px tall with 16px padding.
- Hover: primary goes to `ink`; secondary gets a `surface` fill; links swap the
  underline to `brass`. These transitions take 150ms or less.
- Icons sit at the start (RTL-aware); arrows flip with direction.
- Disabled: `aria-disabled`, `ink-muted` text and border, never opacity alone.

### Product card

- **Photo:** 4:5, `surface` backdrop, 2px radius, `object-fit: contain`. A
  second photo shows on hover (desktop only).
- **Below the photo, Gallery density:** name in Frank Ruhl 500 (`h3`), then
  price, then finish swatches.
- **Below the photo, Catalog density:** name in Assistant 600, then price and SKU
  on one line (tabular), then the stock dot with text, then swatches.
- No frame, no shadow, no lift on hover. Hover underlines the name in `brass`
  and swaps the photo.
- The whole card is one link (stretched). The focus ring wraps the card.
- **Badges:** "New" is a `brass` fill with white `micro` text. "Sample" is an
  `ink` fill with `paper` text. At most two badges per card, never urgency badges.

### Inputs (text, select, textarea)

- **A full 1px frame**, never an underline only: `line-strong` border, `field`
  background, 2px radius, 48px tall, 12px inline padding, 16px text (stops iOS
  from zooming).
- The label sits **above** the field (`ui` type, `ink`), always visible. A hint
  goes under the label in `small` `ink-muted`.
- Focus: a 2px `band` ring (no colour-only change).
- Error: a 2px `danger` border, the message under the field in `danger` with an
  icon, and an error summary at the top of the form that receives focus.
- Checkboxes and radios are 20px, drawn in `band`, inside a 44px-tall label row.
- Placeholder text is `ink-muted` and never replaces the label.

### Filter chips, size and finish pickers

- Size and finish choices: 2px radius, 1px `line-strong` border, 44px tall. When
  selected: a 2px `band` border and a `surface` fill.
- A selected filter shows as a chip with an `accent-ink` border and a "remove"
  icon, whose accessible name includes the filter.

---

## 7. Photography (the condition for this direction)

The gallery look depends on consistent photos. Phone snapshots on random
backgrounds will break it faster than any code can fix.

**Every product photo:**

- **Backdrop:** a seamless warm light-grey/linen sweep, close to `#ECE6DC`. The
  same backdrop for every product.
- **Aspect:** 4:5 portrait, product centred, filling about 70% of the frame
  width, with the same margin on both sides.
- **Angle:** straight on, at the product's mid height. A second photo is a 3/4
  view or a detail of the finish.
- **Light:** soft, from one side (window light or one softbox), with a soft
  shadow under the product. No flash and no reflections of the room in chrome.
- **One photo per finish,** linked to that finish in Sanity, so choosing a
  finish shows the right photo.
- **Resolution:** at least 1600px on the short side.

**To enforce in Sanity** (a follow-up task, not done yet):

- Validation for a minimum size and portrait shape.
- A fixed 4:5 crop with the hotspot.
- Help text in Hebrew under the image field with this checklist and one example
  photo.
- A one-page shooting guide for whoever uploads.

If consistent photos aren't realistic, fall back to direction B's flatter blocks,
which forgive mixed photos far better.

---

## 8. Motion (summary; the full rule is in CLAUDE.md)

- UI transitions take 300ms or less (hover, menus, dialogs: 150–250ms).
- Brand moments may be slower: the hero entrance and the page-change transition.
  The page transition is the logo curtain (navy, the logo rises and lifts). The
  door-handle version was decided against.
- All motion sits inside `prefers-reduced-motion: no-preference`, and nothing
  is hidden without it.

---

## 9. Status

Applied: colour tokens, fonts, radius, focus ring, buttons, badges, fields,
the home blocks (navy showroom tile and professionals band, linen fact tiles)
and brass rules. Not yet: the Gallery vs Catalog density details (§3, the card
text per density in §6) and the photo rules in Sanity (§7). Until real photos
follow §7, the sample images (cool grey backdrops) won't match the stone page.
