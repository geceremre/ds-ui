import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsProgress — basit yatay ilerleme çubuğu.
 *
 * - `value` 0-100 arası normalize edilir; dışında kalan değerler clamp edilir.
 * - `accent` opsiyonları token'larla eşleşir.
 * - `label` ve `showValue` opsiyonel; ikisinden biri true olduğunda üstte
 *   ayrı bir başlık satırı render edilir.
 */
const dsProgressBarVariants = cva(
  "h-full rounded-ds-pill transition-all duration-500 ease-out",
  {
    variants: {
      accent: {
        cyan: "bg-ds-accent-cyan",
        violet: "bg-ds-accent-violet",
        pink: "bg-ds-accent-pink",
        blue: "bg-ds-accent-blue",
        success: "bg-ds-accent-success",
      },
    },
    defaultVariants: {
      accent: "cyan",
    },
  }
)

const trackSizes = {
  sm: "h-1",
  md: "h-2",
  lg: "h-3",
} as const

export interface DsProgressProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dsProgressBarVariants> {
  value: number
  max?: number
  size?: keyof typeof trackSizes
  label?: React.ReactNode
  showValue?: boolean
}

export const DsProgress = React.forwardRef<HTMLDivElement, DsProgressProps>(
  (
    { className, value, max = 100, accent = "cyan", size = "md", label, showValue, ...props },
    ref
  ) => {
    const safeMax = max > 0 ? max : 100
    const pct = Math.min(100, Math.max(0, (value / safeMax) * 100))
    const showHeader = Boolean(label) || showValue

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        {showHeader && (
          <div className="mb-2 flex items-center justify-between gap-2 text-sm">
            {label ? (
              <span className="text-ds-text-secondary">{label}</span>
            ) : (
              <span />
            )}
            {showValue && (
              <span className="font-semibold text-ds-text-primary tabular-nums">
                {Math.round(pct)}%
              </span>
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-valuenow={Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
          className={cn(
            "w-full overflow-hidden rounded-ds-pill bg-ds-bg-elevated",
            trackSizes[size]
          )}
        >
          <div
            className={dsProgressBarVariants({ accent })}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    )
  }
)
DsProgress.displayName = "DsProgress"

export { dsProgressBarVariants }
