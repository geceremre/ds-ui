import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

const dsButtonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-ds-pill font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-main disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-ds-btn-fill hover:bg-ds-btn-hover text-ds-text-primary",
        secondary:
          "bg-ds-bg-card hover:bg-ds-bg-elevated border border-ds-border-strong text-ds-text-primary",
        cyan: "bg-ds-accent-cyan hover:brightness-110 text-ds-bg-main",
        violet: "bg-ds-accent-violet hover:brightness-110 text-ds-text-primary",
        ghost: "text-ds-text-secondary hover:text-ds-text-primary hover:bg-ds-bg-card",
        outline:
          "border border-ds-border-strong bg-transparent hover:bg-ds-bg-card text-ds-text-primary",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-[22px] py-[14px] text-base",
        lg: "h-14 px-8 text-lg",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
)

export interface DsButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof dsButtonVariants> {
  asChild?: boolean
}

export const DsButton = React.forwardRef<HTMLButtonElement, DsButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        ref={ref}
        className={cn(dsButtonVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
DsButton.displayName = "DsButton"

export { dsButtonVariants }
