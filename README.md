# Obsidian Theme · `@emregecer/obsidian-theme`

Dark SaaS design system — token-driven React component library built with **Tailwind CSS** + **Radix UI** + **class-variance-authority**.

> Obsidian, volkanik camın derin siyahına gönderme: sade karanlık yüzeyler, ince kenarlıklar, içinden sızan canlı accent vurgular.

19 component, 6 accent, nested radius system, RSC-safe (flat named exports).

---

## Quick start

### 1. Install

```bash
# GitHub'dan (önerilen, private veya public)
pnpm add github:geceremre/obsidian-theme#v0.1.0

# veya tag yerine branch
pnpm add github:geceremre/obsidian-theme#main
```

Peer dependencies:

```bash
pnpm add react react-dom tailwindcss class-variance-authority clsx tailwind-merge \
  @radix-ui/react-accordion @radix-ui/react-dialog @radix-ui/react-label \
  @radix-ui/react-select @radix-ui/react-slot @radix-ui/react-switch \
  @radix-ui/react-tabs
```

### 2. Import tokens (globals.css veya root layout)

Next.js App Router:

```tsx
// app/layout.tsx
import "@emregecer/obsidian-theme/tokens.css"
```

veya CSS-first:

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@import "@emregecer/obsidian-theme/tokens.css";
```

### 3. Tailwind preset ekle

```js
// tailwind.config.js
const dsPreset = require('@emregecer/obsidian-theme/tailwind-preset')

module.exports = {
  presets: [dsPreset],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@emregecer/obsidian-theme/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {}, // kendi extension'ların
  },
}
```

### 4. Component'leri kullan

```tsx
import {
  DsButton,
  DsCard,
  DsHero,
  DsContentCard,
  DsContentCardThumbnail,
  DsContentCardCategory,
  DsContentCardHeader,
  DsContentCardTitle,
  DsContentCardPrice,
} from "@emregecer/obsidian-theme"

export default function Page() {
  return (
    <div className="min-h-screen bg-ds-bg-main text-ds-text-primary">
      <DsHero>
        <DsHero.Eyebrow dotColor="cyan">v0.1.0</DsHero.Eyebrow>
        <DsHero.Title>
          Dark SaaS for <span className="text-ds-accent-cyan">everyone</span>
        </DsHero.Title>
        <DsHero.Actions>
          <DsButton variant="cyan">Başla</DsButton>
          <DsButton variant="secondary">İncele</DsButton>
        </DsHero.Actions>
      </DsHero>
    </div>
  )
}
```

---

## Components

### Primitives (12)

| Component | Export isimleri | Use case |
|---|---|---|
| `DsButton` | `primary / secondary / cyan / violet / outline / ghost` × `sm / md / lg / icon` | Tüm butonlar |
| `DsCard` | `default / elevated / panel / interactive` | Genel wrapper |
| `DsBadge` | `default / cyan / violet / pink / outline` + `dotColor` | Etiket, pill badge |
| `DsInput` | `default / subtle` × `sm / md / lg` | Text input |
| `DsTextarea` | — | Çok satırlı input |
| `DsLabel` | `default / required` | Form label |
| `DsSelect` | Radix tabanlı compound (8 sub) | Dropdown |
| `DsSwitch` | Radix tabanlı | Toggle |
| `DsTabs` | Radix tabanlı compound | Sekmeler |
| `DsAvatar` | `sm / md / lg / xl` + `accent ring` | Kullanıcı görseli |
| `DsAlert` | `info / success / warning / danger` | Bildirim kutusu |
| `DsProgress` | `cyan / success / pink / warning` | İlerleme çubuğu |

### Composed (5)

| Component | Açıklama |
|---|---|
| `DsHero` | Eyebrow + Title + Description + Actions compound |
| `DsContentCard` | Notched thumbnail kartı — 10 sub-component, 4 accent |
| `DsAccordion` | Radix tabanlı, başlık + içerik grup |
| `DsDialog` | Radix tabanlı modal — 10 sub-component |
| `DsSidebar` | Panel shell için user + sections + items compound |

### Decorative (2)

| Component | Açıklama |
|---|---|
| `DsGrid` | Dekoratif grid backdrop (fixed, pointer-events:none) |
| `DsSectionLabel` | Uppercase tracking başlık |

### Utility

| Export | Açıklama |
|---|---|
| `cnDs` | `extendTailwindMerge`-configured class merger. Custom `ds-*` class group'larını tanır. |

---

## Design tokens

Tüm token'lar CSS variable olarak `:root`'a inject edilir. Tailwind `ds.*` namespace'i bu variable'ları kullanır.

### Surfaces (4)
`ds-bg-main` · `ds-bg-panel` · `ds-bg-card` · `ds-bg-elevated`

### Accents (6)
`ds-accent-cyan` · `ds-accent-blue` · `ds-accent-violet` · `ds-accent-pink` · `ds-accent-success` · `ds-accent-warning`

### Text (3)
`ds-text-primary` · `ds-text-secondary` · `ds-text-muted`

### Borders (3)
`ds-border-soft` · `ds-border-strong` · `ds-border-grid`

### Radius (5)
`rounded-ds-sm` (10) · `rounded-ds-md` (16) · `rounded-ds-lg` (22) · `rounded-ds-xl` (24) · `rounded-ds-pill` (∞)

### Typography
`text-ds-hero` (48/56/700) · `text-ds-body` (18/1.7) · `text-ds-label` (12/0.22em)

---

## Customization

### Override token değerleri

Kendi projende `:root` tekrar tanımlayarak değiştir:

```css
:root {
  --ds-accent-cyan: #3DD68C;  /* yeşile çevir */
  --ds-bg-main: #0A0E1A;       /* daha koyu */
}
```

Tüm component'ler otomatik yansıtır.

### Component'i genişlet

Her component `className` prop'u kabul eder — `cnDs` üzerinden merge edilir, çakışmaz:

```tsx
<DsButton variant="primary" className="rounded-ds-sm">
  Köşeli buton
</DsButton>
```

---

## Version & changelog

- **v0.1.0** (2026-04-22) — İlk public release
  - 19 component (Button, Card, Badge, Input, Textarea, Label, Select, Switch, Tabs, Avatar, Alert, Progress, Grid, SectionLabel, Hero, ContentCard, Accordion, Dialog, Sidebar)
  - Token system (6 accent + 4 surface + 5 radius + 3 typography scale)
  - `cnDs` utility — tailwind-merge ile custom class group config'i
  - RSC uyumlu (flat named exports, compound dot notation yok)

---

## License

MIT — bkz. [LICENSE](./LICENSE)
