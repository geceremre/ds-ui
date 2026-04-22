import { defineConfig } from "tsup"
import { readFile, writeFile } from "node:fs/promises"
import { resolve } from "node:path"

/**
 * ds-ui build config.
 *
 * 2 entry point:
 *  - src/index.ts          → dist/index.{js,cjs,d.ts} (React components)
 *  - src/tailwind-preset.ts → dist/tailwind-preset.{js,cjs,d.ts} (Tailwind config)
 *
 * CSS (tokens.css) ayrıca package.json "build" script'iyle kopyalanır.
 *
 * external: React + Radix + Tailwind tüketici projede peer olarak kurulu.
 * Bundle'a dahil edilmez.
 *
 * Post-build: "use client" directive'i MANUEL olarak sadece component
 * bundle'ının başına eklenir (preset'e eklenmez). tsup'un banner
 * config'i bundler tarafından "ignored" olarak strip edildiği için bu
 * adım zorunlu. Next.js App Router uyumluluğu için kritik.
 */
export default defineConfig({
  entry: {
    index: "src/index.ts",
    "tailwind-preset": "src/tailwind-preset.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  minify: false,
  splitting: false,
  treeshake: true,
  external: [
    "react",
    "react-dom",
    "tailwindcss",
    "@radix-ui/react-accordion",
    "@radix-ui/react-dialog",
    "@radix-ui/react-label",
    "@radix-ui/react-select",
    "@radix-ui/react-slot",
    "@radix-ui/react-switch",
    "@radix-ui/react-tabs",
    "class-variance-authority",
    "clsx",
    "tailwind-merge",
  ],
  async onSuccess() {
    const directive = '"use client";\n'
    const files = ["dist/index.js", "dist/index.cjs"]
    for (const f of files) {
      const p = resolve(f)
      const content = await readFile(p, "utf8")
      if (!content.startsWith('"use client"')) {
        await writeFile(p, directive + content, "utf8")
      }
    }
  },
})
