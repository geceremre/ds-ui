import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

const dsInputVariants = cva(
  "flex w-full rounded-ds-sm border bg-ds-bg-card text-ds-text-primary placeholder:text-ds-text-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-main disabled:cursor-not-allowed disabled:opacity-50 file:border-0 file:bg-transparent file:text-sm file:font-medium",
  {
    variants: {
      variant: {
        default: "border-ds-border-soft hover:border-ds-border-strong",
        subtle: "border-transparent bg-ds-bg-elevated hover:bg-ds-bg-card",
      },
      size: {
        sm: "h-9 px-3 py-1.5 text-sm",
        md: "h-11 px-4 py-2 text-base",
        lg: "h-14 px-5 py-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

type NativeInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">

export interface DsInputProps
  extends NativeInputProps,
    VariantProps<typeof dsInputVariants> {}

export const DsInput = React.forwardRef<HTMLInputElement, DsInputProps>(
  ({ className, type, variant, size, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(dsInputVariants({ variant, size }), className)}
      {...props}
    />
  )
)
DsInput.displayName = "DsInput"

export { dsInputVariants }
