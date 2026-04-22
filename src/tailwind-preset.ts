import type { Config } from "tailwindcss"

/**
 * Tailwind preset — tüketici projenin tailwind.config.js'inde:
 *
 *   const preset = require('@emregecer/obsidian-theme/tailwind-preset')
 *   module.exports = {
 *     presets: [preset],
 *     content: [...],  // kendi content glob'unu da ekle
 *   }
 *
 * NOT: content glob'una `node_modules/@emregecer/obsidian-theme/dist/**` eklemen
 * gerekebilir — ama tsup bundle'ı class name'leri string olarak tutar,
 * çoğu durumda yalnızca kendi src'ini scan etmek yeterli.
 */
const preset: Partial<Config> = {
  content: [],
  theme: {
    extend: {
      colors: {
        ds: {
          "bg-main": "var(--ds-bg-main)",
          "bg-panel": "var(--ds-bg-panel)",
          "bg-card": "var(--ds-bg-card)",
          "bg-elevated": "var(--ds-bg-elevated)",
          "border-soft": "var(--ds-border-soft)",
          "border-strong": "var(--ds-border-strong)",
          "border-grid": "var(--ds-border-grid)",
          "text-primary": "var(--ds-text-primary)",
          "text-secondary": "var(--ds-text-secondary)",
          "text-muted": "var(--ds-text-muted)",
          "accent-cyan": "var(--ds-accent-cyan)",
          "accent-blue": "var(--ds-accent-blue)",
          "accent-violet": "var(--ds-accent-violet)",
          "accent-pink": "var(--ds-accent-pink)",
          "accent-success": "var(--ds-accent-success)",
          "accent-warning": "var(--ds-accent-warning)",
          "btn-fill": "var(--ds-btn-fill)",
          "btn-hover": "var(--ds-btn-hover)",
        },
      },
      borderRadius: {
        "ds-sm": "var(--ds-radius-sm)",
        "ds-md": "var(--ds-radius-md)",
        "ds-lg": "var(--ds-radius-lg)",
        "ds-xl": "var(--ds-radius-xl)",
        "ds-pill": "var(--ds-radius-pill)",
      },
      letterSpacing: {
        "ds-label": "var(--ds-label-tracking)",
      },
      fontSize: {
        "ds-label": [
          "var(--ds-label-size)",
          { letterSpacing: "var(--ds-label-tracking)" },
        ],
        "ds-body": [
          "var(--ds-body-size)",
          { lineHeight: "var(--ds-body-line)" },
        ],
        "ds-hero": [
          "var(--ds-hero-size)",
          {
            lineHeight: "var(--ds-hero-line)",
            fontWeight: "var(--ds-hero-weight)",
          },
        ],
      },
    },
  },
}

export default preset
