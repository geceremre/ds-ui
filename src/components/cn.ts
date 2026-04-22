import { type ClassValue, clsx } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

/**
 * ds/ için özel cn — tailwind-merge'e custom ds-* class'larının
 * doğru gruplara ait olduğunu bildirir. Böylece
 * `cn("text-ds-hero", "text-ds-accent-cyan")` çakışmaz:
 *   - text-ds-hero → font-size grubu
 *   - text-ds-accent-cyan → text-color grubu
 *
 * Legacy @/lib/utils.ts dokunulmaz (ui/ etkilenmez).
 */

const twMergeDs = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        { text: ["ds-hero", "ds-body", "ds-label"] },
      ],
      "text-color": [
        {
          text: [
            "ds-text-primary",
            "ds-text-secondary",
            "ds-text-muted",
            "ds-accent-cyan",
            "ds-accent-blue",
            "ds-accent-violet",
            "ds-accent-pink",
            "ds-accent-success",
            "ds-accent-warning",
            "ds-bg-main", // ters kontrast için kullanılabilir
          ],
        },
      ],
      "bg-color": [
        {
          bg: [
            "ds-bg-main",
            "ds-bg-panel",
            "ds-bg-card",
            "ds-bg-elevated",
            "ds-accent-cyan",
            "ds-accent-blue",
            "ds-accent-violet",
            "ds-accent-pink",
            "ds-accent-success",
            "ds-accent-warning",
            "ds-btn-fill",
            "ds-btn-hover",
          ],
        },
      ],
      "border-color": [
        {
          border: [
            "ds-border-soft",
            "ds-border-strong",
            "ds-accent-cyan",
            "ds-accent-blue",
            "ds-accent-violet",
            "ds-accent-pink",
            "ds-accent-success",
            "ds-accent-warning",
          ],
        },
      ],
      rounded: [
        {
          rounded: ["ds-sm", "ds-md", "ds-lg", "ds-xl", "ds-pill"],
        },
      ],
      tracking: [{ tracking: ["ds-label"] }],
    },
  },
})

export function cnDs(...inputs: ClassValue[]) {
  return twMergeDs(clsx(inputs))
}
