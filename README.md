# Kieli Kitap — Reusable Design Preview Kit

Mobile-first, zero-build-dependency interactive UI previews for Kieli Kitap reviews (Trello + GitHub PRs + Andy/team mobile checks), built for zero-friction reuse and future drop-in integration into Office Web (`kieli-kitap-management` / `OM_office`).

## Live URLs (GitHub Pages)

- **Preview Hub:** https://dnkzjunbae-spec.github.io/kk-design-previews/
- **#262 Advent 2026:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/262-advent-2026/
- **#268 NarSoz as a Reading Plan:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/268-narsoz-plan/
- **#263 Add Videos to Plans:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/263-plan-videos/
- **#290 Plan See Whole Chapter (PR #136):** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/290-plan-see-whole-chapter/
- **#289 / #291 Audio Player UI/UX Lab:** https://dnkzjunbae-spec.github.io/kk-design-previews/previews/289-plan-audio-fix/

## Reusable Architecture

```text
├── index.html                  # Mobile-first Hub (reads manifest.json)
├── manifest.json               # Registry of previews (Trello, PR, status, path)
├── shared/
│   ├── kk-preview-kit.css      # Shared shell, Flutter app dark/light tokens, sticky mobile review bar, responsive phone shell, mobile decision cards
│   ├── kk-preview-kit.js       # Shared helpers: initEmbed (?embed=1 + resize postMessage), iOS-safe copyShareLink, Flutter UI builders & SVG icons
│   └── template/index.html     # Starter template for any new preview
└── previews/<trello-slug>/     # Individual interactive previews
```

### Adding a New Preview (3 Steps)

1. Copy `shared/template/index.html` into `previews/<trello-number>-<slug>/index.html`.
2. Customize the variants, data, and screen renderer using `KKPreviewKit` (`renderStatusBar`, `renderPlanAppBar`, `renderTimeline`, `renderBottomCTA`, `icons`, `initEmbed`, `copyShareLink`) and `--app-*` Flutter palette tokens.
3. Add an entry to `manifest.json` (with `trelloCard`, `trelloNumber`, `prUrl`, `prNumber`, `status`, `path`) and push to `main`.

## Mobile Review Design Rules

Every preview built on `shared/kk-preview-kit` automatically works cleanly on iPhone (375–393px) and Android (360–412px):
- **Above-the-fold phone:** Header description collapses into `<details>` on phones (`<= 640px`), keeping the interactive phone screen visible immediately on load.
- **Sticky thumb-friendly bar:** Horizontally scrollable option pill rail + 1-tap `vs Current (dev)` flip + collapsible `Options` drawer.
- **Zero horizontal overflow:** `.phone-shell` fluidly fits `width: 100%` on phones (`<= 640px`), hides desktop-only width buttons, and sets `overscroll-behavior: contain` inside the phone scroll container.
- **Responsive Decision Matrix:** Automatically renders as stacked cards on narrow mobile viewports instead of a wide horizontal table.

## Integrating into Office Web Later

1. **Iframe Embed (Zero Build Changes):**
   - Fetch `manifest.json` from GitHub Pages to list available previews automatically.
   - Render `<iframe src="<previewUrl>?embed=1" />`. Each preview hides standalone chrome in embed mode and emits `{ type: "kk-preview:resize", id, height }` via `postMessage` for auto-height sizing.
2. **Direct Static Drop-In (Astro / Next.js):**
   - Copy `shared/`, `manifest.json`, and `previews/<slug>/` into `public/` in `kieli-kitap-management` or `OM_office`. All paths are relative with zero external build dependencies.
