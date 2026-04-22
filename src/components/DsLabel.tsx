import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsLabel — form field label.
 *
 * Kullanım:
 *   <DsLabel htmlFor="email">E-posta</DsLabel>
 *   <DsLabel htmlFor="name" required>Ad Soyad</DsLabel>
 *   <DsLabel tone="muted">Opsiyonel not</DsLabel>
 *
 * Gerekçe (trade-off):
 *  - Radix <Label> eklemedim; DOM'un <label> elementini doğrudan kullanıyoruz.
 *    Radix Label sadece click-to-focus davranışı ekler ve form alanı kendi
 *    `id`/`htmlFor` çifti varsa native <label> da aynı davranışı yapar.
 *    Ek bir dependency gerektirmiyor → tutar.
 *  - `required` prop'u yalnızca görsel işaret (aria-required input'un kendisinde).
 */

const dsLabelVariants = cva(
  "inline-flex items-center gap-1 font-medium select-none",
  {
    variants: {
      tone: {
        default: "text-ds-text-secondary",
        primary: "text-ds-text-primary",
        muted: "text-ds-text-muted",
      },
      size: {
        sm: "text-ds-label tracking-ds-label uppercase",
        md: "text-sm",
        lg: "text-base",
      },
    },
    defaultVariants: {
      tone: "default",
      size: "md",
    },
  }
)

export interface DsLabelProps
  extends React.LabelHTMLAttributes<HTMLLabelElement>,
    VariantProps<typeof dsLabelVariants> {
  /** Görsel "zorunlu alan" işareti (cyan asterisk). aria-required değildir — input'a ayrıca ekle. */
  required?: boolean
}

export const DsLabel = React.forwardRef<HTMLLabelElement, DsLabelProps>(
  ({ className, tone, size, required, children, ...props }, ref) => (
    <label
      ref={ref}
      className={cn(dsLabelVariants({ tone, size }), className)}
      {...props}
    >
      {children}
      {required && (
        <span
          aria-hidden
          className="text-ds-accent-cyan"
          title="Zorunlu alan"
        >
          *
        </span>
      )}
    </label>
  )
)
DsLabel.displayName = "DsLabel"

export { dsLabelVariants }
