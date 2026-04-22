import * as React from "react"
import { cnDs as cn } from "./cn"

export interface DsSectionLabelProps
  extends React.HTMLAttributes<HTMLDivElement> {}

export const DsSectionLabel = React.forwardRef<
  HTMLDivElement,
  DsSectionLabelProps
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "text-ds-label tracking-ds-label uppercase text-ds-text-muted font-medium mb-6",
      className
    )}
    {...props}
  >
    {children}
  </div>
))
DsSectionLabel.displayName = "DsSectionLabel"
