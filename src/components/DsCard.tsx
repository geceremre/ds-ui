import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

const dsCardVariants = cva(
  "border transition-colors",
  {
    variants: {
      variant: {
        default: "bg-ds-bg-card border-ds-border-soft",
        elevated: "bg-ds-bg-elevated border-ds-border-strong",
        panel: "bg-ds-bg-panel border-ds-border-soft",
        interactive:
          "bg-ds-bg-card border-ds-border-soft hover:bg-ds-bg-elevated hover:border-ds-border-strong cursor-pointer",
      },
      radius: {
        sm: "rounded-ds-sm",
        md: "rounded-ds-md",
        lg: "rounded-ds-lg",
        xl: "rounded-ds-xl",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "default",
      radius: "lg",
      padding: "md",
    },
  }
)

export interface DsCardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dsCardVariants> {}

export const DsCard = React.forwardRef<HTMLDivElement, DsCardProps>(
  ({ className, variant, radius, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(dsCardVariants({ variant, radius, padding }), className)}
      {...props}
    />
  )
)
DsCard.displayName = "DsCard"

export const DsCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("mb-4", className)} {...props} />
))
DsCardHeader.displayName = "DsCardHeader"

export const DsCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-ds-text-primary text-lg font-semibold", className)}
    {...props}
  />
))
DsCardTitle.displayName = "DsCardTitle"

export const DsCardBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("text-ds-text-secondary text-sm leading-relaxed", className)}
    {...props}
  />
))
DsCardBody.displayName = "DsCardBody"

export { dsCardVariants }
