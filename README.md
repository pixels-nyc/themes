# Pixels NYC — `themes` (MIT)

**67 terminal & web themes + zero-dependency CSS/JS theme engine & 4×4 ordered Bayer dither generator — under the MIT License.**

Part of the **Pixels NYC** non-profit mission: providing high-quality, MIT-licensed code templates across all domains and operating systems, backed by transparent **`CHAINOFGENERATION`** provenance ledgers that protect the public from predatory copyright and property claims.

---

## Included Files

- [`themes.json`](themes.json) — 67 normalized terminal/web palettes (Flexoki Light/Dark, Catppuccin, Gruvbox, Nord, Tokyo Night, Rose Pine, Everforest, Kanagawa, Solarized, and more) with semantic `--fx-*` CSS tokens, light/dark modes, and swatches.
- [`theme-engine.css`](theme-engine.css) — Semantic CSS custom property contract & `.dither-rule` styling.
- [`theme-engine.js`](theme-engine.js) — Zero-dependency client-side `PixelsThemeEngine` with `localStorage` persistence, `prefers-color-scheme` fallback, live cycling, and dynamic 4×4 ordered Bayer SVG dither generation.
- [`CHAINOFGENERATION.md`](CHAINOFGENERATION.md) — Transparent provenance & legal-compliance ledger denoting the source and generation lineage of every file.
- [`LICENSE`](LICENSE) — Standard **MIT License**.

## Quickstart

```html
<link rel="stylesheet" href="./theme-engine.css" />
<script src="./theme-engine.js"></script>
<script>
  const engine = new PixelsThemeEngine({ catalogUrl: './themes.json' });
  engine.init().then(() => {
    // engine.apply('Flexoki Light');
    // engine.cycle(1);
    // engine.setDither(true);
  });
</script>
```

## Pixels NYC Mission & Boundary

- **Public Templates (`pixels-nyc`)**: Open-sourced under the **MIT License** with **`CHAINOFGENERATION`** ledgers to ensure clear provenance and defend public builders against predatory IP claims.
- **Internal Engine (`PiX OS` → `v0.9000`)**: The internal Linux operating system powering Pixels NYC's operations is governed separately under the [FnaF v1.0 & AVN v1.0 licenses](https://github.com/pixels-nyc/pixos) on its path to `v0.9000`.
- **Live Hub**: [`https://pixels-nyc.github.io/`](https://pixels-nyc.github.io/)
