# @castroai/brand

The Castro AI design system as one package: colors, type, spacing, radius, the shadcn/ui theme, the logo, and Remotion helpers. Everything is generated from **`tokens/tokens.json`**. That file is the single source of truth.

```
tokens/tokens.json   ← edit this (and only this)
        │  npm run build   (no dependencies; also checks WCAG contrast)
        ▼
dist/shadcn.css      shadcn/ui + Tailwind v4 theme (light + .dark)
dist/tokens.css      plain CSS variables for non-Tailwind pages and emails
dist/index.js|cjs    tokens as JS, typed (index.d.ts)
dist/logo.js         <CastroMark/>, <CastroWordmark/>, <CastroLogo/>
dist/remotion.js     loadBrandFonts(), video palette, stage names
dist/registry/*.json shadcn registry items (theme + branded Button)
assets/logo/*.svg    logo files
```

## Use it in a Next.js + shadcn project

1. **Install** (pick one way to share it; see "Publishing" below):

   ```bash
   npm i @castroai/brand                                     # from a registry
   npm i github:<you>/castroai-brand#v1.0.0                  # straight from git
   ```

2. **Theme.** Replace the whole of `app/globals.css` with:

   ```css
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "@castroai/brand/shadcn.css";
   ```

   Delete the `:root`, `.dark`, `@theme inline` and `@layer base` blocks that `shadcn init` wrote; the package provides them. Every shadcn component you add picks up the brand automatically.

3. **Fonts.** Copy `templates/next/app/fonts.ts` into your app and put `fontVariables` on `<html>` (see `templates/next/app/layout.tsx`). `next/font` has to be called inside the app, which is why this file is copied in rather than imported.

4. **Dark mode.** Use `next-themes` with `attribute="class"`. The theme keys off the `.dark` class, exactly like stock shadcn.

5. **Branded Button (optional).** It adds a `signal` (orange CTA) variant and fixes destructive text contrast:

   ```bash
   cp node_modules/@castroai/brand/src/shadcn/button.tsx components/ui/button.tsx
   # or, once dist/registry is hosted (e.g. castroai.com/r/):
   npx shadcn@latest add https://castroai.com/r/castroai-button.json
   ```

`templates/next/components.json` is a matching shadcn config (new-york, CSS variables, Tailwind v4).

## What you get in Tailwind

| Utility | Light | Dark | Use for |
|---|---|---|---|
| `bg-background` / `text-foreground` | paper / ink | night / mist | page |
| `bg-primary` | ink #13213C | mist #E6EBF3 | default buttons |
| `bg-signal text-signal-foreground` | #F25C1F / ink | #FF7A45 / night | the one CTA per view |
| `text-signal-text` | #C2410C | #FF7A45 | orange words on a background |
| `text-link` | #2459C7 | #6E9BFF | links |
| `text-blueprint`, `bg-grid` | #2E6BE6, #E8ECF2 | #6E9BFF, #16213A | diagrams, grid lines |
| `border-input` | #7A859C | #5B6B8C | form fields (≥3:1) |
| `font-heading`, `font-sans`, `font-mono` | Space Grotesk, Inter, JetBrains Mono | | |
| `rounded-sm/md/lg/xl` | 6 / 8 / 12 / 16 px | | |
| `tracking-heading`, `tracking-label`, `text-display` | | | headings, mono labels, hero |
| `mono-label`, `blueprint-grid` | | | brand utilities |

shadcn's `accent` is the quiet hover gray (#E8ECF2), not orange, so menus and ghost buttons stay calm. Orange is `signal`. Never put white text on signal; it fails contrast. The build enforces that.

Spacing uses Tailwind's 4 px scale (`p-4` = 16 px), which matches the brand's `--space-*` scale.

## Use the tokens anywhere else

```ts
import { tokens, palette, shadcn } from "@castroai/brand";
palette["signal-500"];       // "#F25C1F" (typed as that literal)
shadcn.dark.background;      // "#0B1220"
```

```css
/* Plain HTML, MDX, email templates */
@import "@castroai/brand/tokens.css";   /* --color-text, --color-accent, --font-heading, --space-6 ... */
```

Logo in React:

```tsx
import { CastroLogo, CastroMark } from "@castroai/brand/logo";
<CastroLogo height={28} />                 // mark + wordmark
<CastroMark size={16} />                   // auto "small cut" at ≤32 px
<CastroMark size={120} shape="circle" />   // avatar
```

## Remotion

```bash
npm i @castroai/brand @remotion/google-fonts
```

```tsx
import { loadBrandFonts, video, stages } from "@castroai/brand/remotion";
const fonts = loadBrandFonts();   // once, at module scope
```

See `templates/remotion/Root.tsx` for a title card built this way.

## Changing the brand

1. Edit `tokens/tokens.json`. A value like `"{palette.ink-900}"` references another token.
2. `npm run build`. It fails and lists the pair if any rule in `contrast` drops below AA.
3. Bump `version` in `package.json`, commit, tag (`git tag v1.1.0 && git push --tags`).
4. In each project: `npm update @castroai/brand` (or bump the git tag).

`npm run check` fails if `dist/` is stale, which keeps CI and installs honest.

## Publishing

- **GitHub Packages (recommended for private use):** `.github/workflows/release.yml` publishes on every `v*` tag. The npm scope must match your GitHub user or org, so either create a `castroai` org or rename the package to `@<your-username>/brand`. Consuming projects need an `.npmrc` with `@castroai:registry=https://npm.pkg.github.com` and a token with `read:packages`.
- **Git dependency (zero setup):** `npm i github:<you>/castroai-brand#v1.0.0`. The `prepare` script builds `dist/` on install.
- **Monorepo:** drop the folder into `packages/brand` and depend on `"@castroai/brand": "workspace:*"`.
- **public npm:** set `"publishConfig": { "access": "public" }` and `npm publish`.

All fonts are free under the SIL Open Font License. Logo wordmark SVGs use live text; outline them before using outside the web.
