/* Pixels NYC — MIT Theme Engine (term_configurator web alternative)
 * Drop-in client-side engine for 67 terminal/web colorschemes + 4x4 ordered Bayer dither.
 * License: MIT (see LICENSE & CHAINOFGENERATION.md)
 */
(function (global) {
  const LS_THEME = 'pixos_term_theme_v1';
  const LS_DITHER = 'pixos_term_dither_v1';

  function enc(c) {
    return encodeURIComponent(c || '#878580');
  }

  function buildDitherSvg(vars, mode) {
    const ui2 = enc(vars['--fx-ui-2'] || '#343331');
    const ui3 = enc(vars['--fx-ui-3'] || '#403E3C');
    const op1 = mode === 'light' ? '0.42' : '0.32';
    const op2 = mode === 'light' ? '0.30' : '0.22';
    const canvasSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Crect x='0' y='0' width='1' height='1' fill='${ui2}' fill-opacity='${op1}'/%3E%3Crect x='2' y='2' width='1' height='1' fill='${ui2}' fill-opacity='${op2}'/%3E%3C/svg%3E")`;
    const ruleSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4' viewBox='0 0 4 4'%3E%3Crect x='0' y='0' width='1' height='1' fill='${ui3}'/%3E%3Crect x='2' y='1' width='1' height='1' fill='${ui3}'/%3E%3Crect x='1' y='2' width='1' height='1' fill='${ui2}'/%3E%3Crect x='3' y='3' width='1' height='1' fill='${ui2}'/%3E%3C/svg%3E")`;
    return { canvasSvg, ruleSvg };
  }

  class PixelsThemeEngine {
    constructor(opts = {}) {
      this.catalogUrl = opts.catalogUrl || './themes.json';
      this.catalog = [];
      this.active = null;
      this.dither = true;
      this.listeners = new Set();
    }

    onChange(fn) {
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    emit() {
      for (const fn of this.listeners) {
        try { fn(this.active, this.dither); } catch (_) {}
      }
    }

    setDither(on, persist = true) {
      this.dither = Boolean(on);
      document.documentElement.setAttribute('data-pix-dither', this.dither ? 'on' : 'off');
      if (persist) {
        try { localStorage.setItem(LS_DITHER, this.dither ? 'on' : 'off'); } catch (_) {}
      }
      this.emit();
    }

    apply(nameOrEntry, persist = true) {
      const entry = typeof nameOrEntry === 'string'
        ? this.catalog.find((t) => t.name === nameOrEntry)
        : nameOrEntry;
      if (!entry || !entry.vars) return null;

      this.active = entry;
      const root = document.documentElement;
      root.style.colorScheme = entry.mode || 'dark';
      root.setAttribute('data-pix-theme', entry.name);
      root.setAttribute('data-pix-mode', entry.mode || 'dark');

      for (const [k, v] of Object.entries(entry.vars)) {
        root.style.setProperty(k, v);
      }

      const { canvasSvg, ruleSvg } = buildDitherSvg(entry.vars, entry.mode);
      root.style.setProperty('--dither-canvas', canvasSvg);
      root.style.setProperty('--dither-rule', ruleSvg);

      if (persist) {
        try { localStorage.setItem(LS_THEME, entry.name); } catch (_) {}
      }
      this.emit();
      return entry;
    }

    cycle(delta = 1) {
      if (!this.catalog.length) return null;
      const idx = this.catalog.findIndex((t) => this.active && t.name === this.active.name);
      const next = (idx < 0 ? 0 : idx + delta + this.catalog.length) % this.catalog.length;
      return this.apply(this.catalog[next]);
    }

    async init() {
      try {
        this.setDither(localStorage.getItem(LS_DITHER) !== 'off', false);
      } catch (_) {
        this.setDither(true, false);
      }

      const res = await fetch(this.catalogUrl, { cache: 'default' });
      if (res.ok) {
        this.catalog = await res.json();
      }

      if (this.catalog.length) {
        let saved = null;
        try { saved = localStorage.getItem(LS_THEME); } catch (_) {}
        const prefersLight = global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches;
        const fallback = prefersLight ? 'Flexoki Light' : 'Flexoki Dark';
        const initial =
          this.catalog.find((t) => t.name === saved) ||
          this.catalog.find((t) => t.name === fallback) ||
          this.catalog[0];
        this.apply(initial, false);
      }
      return this.catalog;
    }
  }

  global.PixelsThemeEngine = PixelsThemeEngine;
})(typeof window !== 'undefined' ? window : globalThis);
