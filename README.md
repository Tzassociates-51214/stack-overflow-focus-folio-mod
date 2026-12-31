# Stack Overflow Focus — Folio Browser Mod

Stack Overflow in your wallpaper's colors, with calm code reading and text that
stays readable on every surface.

By **Zilly Shah — TZ Associates** · Contact: pinspiremedia1234@gmail.com · MIT

## What it is

A site mod for the [Folio browser](https://github.com/folio-browser/mods) that
restyles `stackoverflow.com` using Folio's wallpaper-derived `--mod-*` color
variables. Change your wallpaper and Stack Overflow follows — question lists,
answers, code blocks, tags, buttons and forms all take the same palette.

It is the 12th mod in the TZ Associates Folio series (ChatGPT Calm, GitHub
Focus, WhatsApp Wallpaper, YouTube Calm, Instagram Calm, X Focus, Gmail Calm,
LinkedIn Focus, Reddit Reader, Daraz Calm, Shopify Calm).

## Design rules

Built from the Folio review feedback on the earlier mods:

- **Wallpaper colors only** — no fixed hex/rgb colors anywhere in the CSS.
- **Readable pairs** — `--mod-bg` / `--mod-surface` / `--mod-surface-2` always
  carry `--mod-text`; `--mod-accent` is only used with `--mod-on-accent`.
- **Nothing hidden** — no `display:none`, `visibility:hidden`, `opacity:0` or
  transparent text. Every label, button and count stays visible.
- **Clear, flat surfaces** — hairline separators instead of heavy boxes and
  bubbles; the accepted answer gets an accent edge, its text untouched.
- **Comfortable reading** — 1.75 line-height in question/answer bodies, one
  soft surface for code blocks.

## Files

| File | Purpose |
|---|---|
| `mod/stack-overflow-focus/mod.css` | The mod CSS (paste into Folio's Style Editor or the submission form) |
| `mod/stack-overflow-focus/mod.json` | Mod metadata (id, name, site, description) |
| `index.html` | Demo preview page with a sample wallpaper palette |
| `test/check-mod.js` | Checker enforcing the design rules above |
| `SUBMISSION.md` | Ready-to-paste fields for the official Folio submission form |

## How to use

1. **Preview:** open `index.html` in any browser (or the GitHub Pages demo) to
   see the styling with sample wallpaper colors.
2. **Try it in Folio now:** open stackoverflow.com in Folio, open the Style
   Editor, and paste the contents of `mod.css`.
3. **Official submission:** see `SUBMISSION.md` — it is submitted after the
   earlier ChatGPT Calm mod is approved, with a real before/after thumbnail
   as the Folio rules require.

## Verify

```bash
node test/check-mod.js
```

Checks metadata shape, balanced CSS, wallpaper-variables-only colors, readable
text/background pairs, and that nothing is hidden.

## License

MIT — see `LICENSE`. Not affiliated with Stack Overflow or Folio; a community
mod by Zilly Shah (TZ Associates).
