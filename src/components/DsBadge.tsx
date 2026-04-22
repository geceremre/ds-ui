import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

const dsBadgeVariants = cva(
  "inline-flex items-center gap-2 rounded-ds-pill border text-ds-label tracking-ds-label uppercase font-medium",
  {
    variants: {
      variant: {
        default:
          "bg-ds-bg-panel/60 border-ds-border-soft text-ds-text-secondary",
        cyan: "bg-ds-accent-cyan/10 border-ds-accent-cyan/30 text-ds-accent-cyan",
        violet:
          "bg-ds-accent-violet/10 border-ds-accent-violet/30 text-ds-accent-violet",
        pink: "bg-ds-accent-pink/10 border-ds-accent-pink/30 text-ds-accent-pink",
        outline: "bg-transparent border-ds-border-strong text-ds-text-secondary",
      },
      size: {
        sm: "px-3 py-1",
        md: "px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface DsBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof dsBadgeVariants> {
  /** Opsiyonel dot rengi (glow). undefined ise dot gösterilmez. */
  dotColor?: "cyan" | "violet" | "pink" | "blue"
}

const dotColorMap = {
  cyan: "bg-ds-accent-cyan shadow-[0_0_12px_var(--ds-accent-cyan)]",
  violet: "bg-ds-accent-violet shadow-[0_0_12px_var(--ds-accent-violet)]",
  pink: "bg-ds-accent-pink shadow-[0_0_12px_var(--ds-accent-pink)]",
  blue: "bg-ds-accent-blue shadow-[0_0_12px_var(--ds-accent-blue)]",
} as const

export const DsBadge = React.forwardRef<HTMLSpanElement, DsBadgeProps>(
  ({ className, variant, size, dotColor, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(dsBadgeVariants({ variant, size }), className)}
      {...props}
    >
      {dotColor && (
        <span
          aria-hidden
          className={cn("h-2 w-2 rounded-full", dotColorMap[dotColor])}
        />
      )}
      {children}
    </span>
  )
)
DsBadge.displayName = "DsBadge"

export { dsBadgeVariants }
