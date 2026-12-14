# Pixels NYC — `themes` (MIT)

**67 terminal & web themes + zero-dependency CSS/JS theme engine & 4×4 ordered Bayer dither generator — under the MIT License.**

Part of the **Pixels NYC** non-profit mission: providing high-quality, MIT-licensed code templates across all domains and operating systems, backed by **cryptographic `CHAINOFGENERATION` ledgers** (SHA-256 hash-chained provenance records) that protect the public from predatory copyright and property claims.

---

## Included Files

- [`themes.json`](themes.json) — 67 normalized terminal/web palettes (Flexoki Light/Dark, Catppuccin, Gruvbox, Nord, Tokyo Night, Rose Pine, Everforest, Kanagawa, Solarized, and more) with semantic `--fx-*` CSS tokens, light/dark modes, and swatches.
- [`theme-engine.css`](theme-engine.css) — Semantic CSS custom property contract & `.dither-rule` styling.
- [`theme-engine.js`](theme-engine.js) — Zero-dependency client-side `PixelsThemeEngine` with `localStorage` persistence, `prefers-color-scheme` fallback, live cycling, and dynamic 4×4 ordered Bayer SVG dither generation.
- [`CHAINOFGENERATION.json`](CHAINOFGENERATION.json) — Machine-verifiable SHA-256 hash-chained cryptographic provenance ledger.
- [`CHAINOFGENERATION.md`](CHAINOFGENERATION.md) — Human-readable cryptographic ledger, hashes, and verification instructions.
- [`LICENSE`](LICENSE) — Standard **MIT License**.

## Quickstart

```html
<link rel="stylesheet" href="./theme-engine.css" />
<script src="./theme-engine.js"></script>
<script>
  const engine = new PixelsThemeEngine({ catalogUrl: "./themes.json" });
  engine.init().then(() => {
    // engine.apply("Flexoki Light");
    // engine.cycle(1);
    // engine.setDither(true);
  });
</script>
```

## Pixels NYC Mission & Boundary

- **Public Templates (`pixels-nyc`)**: Open-sourced under the **MIT License** with **cryptographic `CHAINOFGENERATION` ledgers** to prove clean-room provenance and defend public builders against predatory IP claims.
- **Internal Engine (`PiX OS`)**: The internal Linux operating system powering Pixels NYC's operations is governed separately under the [FnaF & AVN pre-release license drafts](https://github.com/pixels-nyc/pixos) (both **non-exclusive and non-binding**, set to reach `v0.9000` prior to initial public release).
- **Live Hub**: [`https://pixels-nyc.github.io/`](https://pixels-nyc.github.io/)
