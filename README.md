# Kieli Kitap — Design Previews

Standalone, shareable interactive UI previews for Kieli Kitap app reviews — structured for zero-friction future integration into Office Web (`kieli-kitap-management` / `OM_office`).

## Live URLs (GitHub Pages)

- **Preview Hub:** https://dnkzjunbae-spec.github.io/kk-design-previews/
- **#290 Plan See Whole Chapter:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/290-plan-see-whole-chapter/
- **#289 Plan Audio Fix:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/289-plan-audio-fix/
- **#289 Embed Mode:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/289-plan-audio-fix/?embed=1

## Integrating into Office Web Later

Two zero-rewrite options:

1. **Iframe Embed (Zero Build Changes):**
   - Fetch `manifest.json` from this repo's GitHub Pages URL to list available previews automatically.
   - Render `<iframe src="<previewUrl>?embed=1" />`. Each preview hides its standalone chrome in embed mode and emits `{ type: "kk-preview:resize", id, height }` via `postMessage` for auto-height sizing.
2. **Direct Static Drop-In (Astro / Next.js):**
   - Copy `manifest.json` and `previews/<slug>/` into `public/previews/` in `kieli-kitap-management` (Astro) or `OM_office` (Next.js). All preview assets use relative paths and zero external build dependencies.
