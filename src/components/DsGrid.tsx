import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsGrid — dekoratif grid backdrop.
 * Fixed position, içeriğin arkasına yerleşir. pointer-events:none.
 */

const dsGridVariants = cva("pointer-events-none fixed inset-0", {
  variants: {
    intensity: {
      soft: "opacity-40",
      default: "opacity-60",
      strong: "opacity-80",
    },
    mask: {
      none: "",
      top: "[mask-image:radial-gradient(ellipse_at_50%_0%,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.3)_60%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_at_50%_0%,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.3)_60%,transparent_100%)]",
      center:
        "[mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.9)_0%,transparent_70%)] [-webkit-mask-image:radial-gradient(ellipse_at_center,rgba(0,0,0,0.9)_0%,transparent_70%)]",
    },
  },
  defaultVariants: {
    intensity: "default",
    mask: "top",
  },
})

export interface DsGridProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dsGridVariants> {
  /** Grid hücre boyutu (px). Default: 56 */
  cell?: number
}

export const DsGrid = React.forwardRef<HTMLDivElement, DsGridProps>(
  ({ className, intensity, mask, cell = 56, style, ...props }, ref) => (
    <div
      ref={ref}
      aria-hidden
      className={cn(dsGridVariants({ intensity, mask }), className)}
      style={{
        backgroundImage:
          "linear-gradient(var(--ds-border-grid) 1px, transparent 1px), linear-gradient(90deg, var(--ds-border-grid) 1px, transparent 1px)",
        backgroundSize: `${cell}px ${cell}px`,
        ...style,
      }}
      {...props}
    />
  )
)
DsGrid.displayName = "DsGrid"

export { dsGridVariants }
