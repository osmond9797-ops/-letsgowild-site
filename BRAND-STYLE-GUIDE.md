# LetsGoWild — Brand Style Guide

This is the single source of truth for your visual identity. The site is built so that **most of this is enforced automatically** — every page links to one shared file, `css/style.css`. If you follow the rules below, your brand stays consistent without you having to remember every detail every time.

---

## Colors

Sampled directly from your reference logo image, not approximated:

| Name | Hex | Where it's used |
|---|---|---|
| 🔵 Balloon Blue | `#0096F0` | Rainbow lettering, chips, accents |
| 🔴 Poppy Red | `#F02D4B` | Primary buttons, prices, rainbow lettering |
| 🟡 Golden Yellow | `#FFC33C` | Chips, logo mark, rainbow lettering |
| 🟢 Leaf Green | `#4BB43C` | WhatsApp button, chips, rainbow lettering |
| Ink (near-black) | `#232323` | Text, borders |
| Cream | `#FFF9EF` | Page background |

**These live as CSS variables** in `css/style.css` (`--blue`, `--red`, `--yellow`, `--green`, etc.). If you ever want to nudge a shade, change it once there — it updates on every page.

**Rule of thumb:** don't introduce new colors outside this set for buttons, chips, or headlines. If you want variety, vary *which* of the four brand colors you use where, not the palette itself — that repetition is what makes a color palette feel like a brand instead of a rainbow.

---

## Fonts

| Font | Use for | Why |
|---|---|---|
| **Chewy** | The rainbow-lettering treatment only (hero headlines, "brand voice" moments) | Closely matches the bubbly, hand-drawn marker look in your reference image |
| **Baloo 2** | All other headings, buttons, prices, nav | Rounded and playful like Chewy, but far more readable at smaller sizes |
| **Nunito** | Body paragraphs, blog post text | Friendly rounded sans that stays easy to read for long-form content |

All three are free Google Fonts, already linked in every page's `<head>`. Don't introduce a fourth font — the three above cover every situation (playful brand moment, heading, body text).

---

## The Rainbow Lettering Treatment

This is your signature move — it's what made the reference image instantly recognizable, so it should show up anywhere you want maximum "this is LetsGoWild" impact: the homepage hero, the blog page title, maybe a section divider here and there. **Don't use it for body text or anywhere it needs to be quickly scannable** — it's a brand moment, not a body font.

**How to use it on any page:**

```html
<h1 class="rainbow rainbow-auto">WELCOME TO TANZANIA</h1>
```

Just write the text normally with the two classes `rainbow rainbow-auto` — a small script (`js/rainbow.js`, already linked on every page) automatically splits it into individually colored, slightly tilted letters cycling through blue → red → yellow → green. You never have to manually color each letter.

**Don't overuse it.** One rainbow headline per page is usually right. Two on a page starts to fight itself.

---

## Buttons & Chips

- **Primary button** (`.btn-primary`) — red background, black border, bold shadow that "pops" on hover. Use for the main action on a page (WhatsApp, main CTA).
- **WhatsApp button** (`.btn-whatsapp`) — always green, always in the header. Keep this consistent site-wide so people learn to look for it in the same place.
- **Chips** (`.chip`, plus `.blue`/`.red`/`.yellow`/`.green`) — small rounded labels for tags/categories (like "COST GUIDE" or "TALA LICENSED"). Rotate the color per section so the page doesn't feel monotone, but keep the same chip *style* everywhere.

---

## Cards

Every card (trip cards, blog cards, gallery slots) uses the same shared `.card` class: white background, thick black border, chunky drop shadow, rounded corners, gentle lift on hover. This consistency is what makes the site feel like one cohesive brand rather than several different pages bolted together — don't create a "new" card style for a new section; reuse `.card`.

---

## Photography style (once you have real photos)

Your placeholders right now are brand-colored gradients — intentional, so nothing looks broken before you have real content. When you add real photos:
- Keep the thick black border and rounded corners the `.card` class already applies — don't design photos to look "clean and corporate," the border/shadow treatment is part of the playful identity
- Bright, well-lit, real-moment photos (guests laughing, real dust, real animals) fit this brand far better than posed or overly polished shots — it matches the "we show you the real thing" positioning from your growth strategy

---

## How Consistency Is Actually Enforced

This is the direct answer to "I want it maintained all the time":

1. **One stylesheet, `css/style.css`, linked by every page.** Colors and fonts are defined once as variables at the top of that file. You will never need to update a color in five different places — update it once, and every page that links to the stylesheet updates automatically on next page load.
2. **The rainbow script, `js/rainbow.js`,** is also linked by every page, so the signature lettering effect works the same way everywhere without manual per-letter styling.
3. **When you create a new page** (a new blog post, for example), start from `blog/post-template.html` rather than building from scratch — it already links to the shared stylesheet and script, and already uses the shared `.card`, `.chip`, and `.btn-primary` classes. As long as you build from the template, consistency is automatic, not something you have to remember.
4. **If you ever want to change the brand** (new color, different font), there is exactly one place to do it: `css/style.css`. That's the whole point of building it this way.
