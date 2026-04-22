"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsAlert — 4 varyantlı bilgilendirme / durum kartı.
 *
 * - `variant`: info (cyan), success (yeşil), warning (amber), danger (pink)
 * - `title`: opsiyonel başlık; verilmezse çocuklar direkt render edilir.
 * - `dismissible`: true ise sağ üstte "x" butonu çıkar, tıklayınca bileşen
 *   state'inden gizlenir. (Mock data kullanan proto sayfalar için uygun.)
 * - `icon`: varyanta göre default bir SVG ikon kullanılır, özelleştirmek için
 *   `icon` slot'u geçilebilir.
 */
const dsAlertVariants = cva(
  "relative flex gap-3 rounded-ds-md border px-4 py-3 text-sm transition-colors",
  {
    variants: {
      variant: {
        info: "border-ds-accent-cyan/40 bg-ds-accent-cyan/10 text-ds-text-primary",
        success:
          "border-ds-accent-success/40 bg-ds-accent-success/10 text-ds-text-primary",
        warning:
          "border-ds-accent-warning/40 bg-ds-accent-warning/10 text-ds-text-primary",
        danger:
          "border-ds-accent-pink/40 bg-ds-accent-pink/10 text-ds-text-primary",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  }
)

const iconColor: Record<NonNullable<VariantProps<typeof dsAlertVariants>["variant"]>, string> = {
  info: "text-ds-accent-cyan",
  success: "text-ds-accent-success",
  warning: "text-ds-accent-warning",
  danger: "text-ds-accent-pink",
}

const defaultIcons: Record<NonNullable<VariantProps<typeof dsAlertVariants>["variant"]>, React.ReactNode> = {
  info: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="8" r="1.2" fill="currentColor" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 12.5l2.5 2.5L16 9.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path d="M12 3.5L21 19H3L12 3.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.2" fill="currentColor" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M9 9l6 6M15 9l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
}

export interface DsAlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof dsAlertVariants> {
  title?: React.ReactNode
  icon?: React.ReactNode
  dismissible?: boolean
  onDismiss?: () => void
}

export const DsAlert = React.forwardRef<HTMLDivElement, DsAlertProps>(
  ({ className, variant = "info", title, icon, dismissible, onDismiss, children, ...props }, ref) => {
    const [hidden, setHidden] = React.useState(false)
    if (hidden) return null

    const resolvedVariant = variant ?? "info"
    const renderedIcon = icon ?? defaultIcons[resolvedVariant]

    return (
      <div
        ref={ref}
        role={resolvedVariant === "danger" || resolvedVariant === "warning" ? "alert" : "status"}
        className={cn(dsAlertVariants({ variant: resolvedVariant }), className)}
        {...props}
      >
        <span className={cn("mt-0.5 shrink-0", iconColor[resolvedVariant])}>{renderedIcon}</span>
        <div className="flex-1 min-w-0">
          {title && (
            <p className="font-semibold text-ds-text-primary leading-tight">{title}</p>
          )}
          {children && (
            <div className={cn("text-ds-text-secondary", title && "mt-1")}>{children}</div>
          )}
        </div>
        {dismissible && (
          <button
            type="button"
            aria-label="Kapat"
            onClick={() => {
              setHidden(true)
              onDismiss?.()
            }}
            className="ml-2 shrink-0 rounded-ds-sm p-1 text-ds-text-muted hover:bg-ds-bg-elevated hover:text-ds-text-primary transition-colors"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        )}
      </div>
    )
  }
)
DsAlert.displayName = "DsAlert"

export { dsAlertVariants }
