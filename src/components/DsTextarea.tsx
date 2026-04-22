import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsTextarea — çok satırlı metin girdisi.
 *
 * DsInput ile aynı token/variant sözleşmesini paylaşır; yalnızca y-ekseni
 * davranışı farklı (min-height + resize-y).
 *
 * Kullanım:
 *   <DsTextarea placeholder="Not ekle…" rows={4} />
 *   <DsTextarea variant="subtle" rows={6} />
 */

const dsTextareaVariants = cva(
  "flex w-full rounded-ds-sm border bg-ds-bg-card text-ds-text-primary placeholder:text-ds-text-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-main disabled:cursor-not-allowed disabled:opacity-50 resize-y",
  {
    variants: {
      variant: {
        default: "border-ds-border-soft hover:border-ds-border-strong",
        subtle: "border-transparent bg-ds-bg-elevated hover:bg-ds-bg-card",
      },
      size: {
        sm: "min-h-[80px] px-3 py-2 text-sm",
        md: "min-h-[112px] px-4 py-3 text-base",
        lg: "min-h-[144px] px-5 py-4 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

type NativeTextareaProps = Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
>

export interface DsTextareaProps
  extends NativeTextareaProps,
    VariantProps<typeof dsTextareaVariants> {}

export const DsTextarea = React.forwardRef<HTMLTextAreaElement, DsTextareaProps>(
  ({ className, variant, size, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(dsTextareaVariants({ variant, size }), className)}
      {...props}
    />
  )
)
DsTextarea.displayName = "DsTextarea"

export { dsTextareaVariants }
