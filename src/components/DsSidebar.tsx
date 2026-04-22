import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsSidebar — panel shell'inin sol navigasyonu.
 *
 * Compound API — açıkça bir "navigation surface"i modeller:
 *
 *   <DsSidebar>
 *     <DsSidebar.User name="..." email="..." />
 *     <DsSidebar.Stats>
 *       <DsSidebar.Stat value="12" label="Randevu" />
 *     </DsSidebar.Stats>
 *     <DsSidebar.Section label="Genel">
 *       <DsSidebar.Item icon={...} href="...">Genel Bakış</DsSidebar.Item>
 *       <DsSidebar.Item icon={...} active>Randevularım</DsSidebar.Item>
 *     </DsSidebar.Section>
 *   </DsSidebar>
 *
 * Tasarım kararları:
 *  - Desktop'ta sticky; mobile'da drawer davranışı sayfa sorumluluğunda
 *    (bu component sadece surface; collapse/toggle state'i konteyner kararı).
 *  - `active` prop'u tüketici tarafından belirlenir — usePathname gibi
 *    router koşulları Sidebar'ın içinde değil, sayfada çözülür (test edilebilir).
 *  - Icon slot'u `ReactNode` — DS'te DsIcon henüz yok; sayfa kendi inline SVG'sini
 *    ya da ui/Icon'u kullanabilir (sonradan DsIcon çıktığında slot değişmez).
 */

const dsSidebarVariants = cva(
  "bg-ds-bg-panel border-r border-ds-border-soft flex flex-col",
  {
    variants: {
      width: {
        md: "w-64",
        lg: "w-72",
      },
    },
    defaultVariants: {
      width: "md",
    },
  }
)

export interface DsSidebarProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof dsSidebarVariants> {}

const DsSidebarRoot = React.forwardRef<HTMLElement, DsSidebarProps>(
  ({ className, width, children, ...props }, ref) => (
    <aside
      ref={ref}
      className={cn(dsSidebarVariants({ width }), className)}
      {...props}
    >
      {children}
    </aside>
  )
)
DsSidebarRoot.displayName = "DsSidebar"

/* ---------- User Header ---------- */

export interface DsSidebarUserProps {
  name: string
  email: string
  image?: string | null
  /** Sağ üstteki slot — opsiyonel (ayar ikonu, logout, vb.) */
  action?: React.ReactNode
}

const DsSidebarUser = React.forwardRef<HTMLDivElement, DsSidebarUserProps>(
  ({ name, email, image, action }, ref) => {
    // İsimden baş harfleri türet — avatar fallback
    const initials = name
      .split(" ")
      .map((n) => n[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase()
    return (
      <div
        ref={ref}
        className="flex items-center gap-3 px-5 py-5 border-b border-ds-border-soft"
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={name}
            className="w-10 h-10 rounded-full object-cover border border-ds-border-strong shrink-0"
          />
        ) : (
          <div
            aria-hidden
            className="w-10 h-10 rounded-full bg-ds-accent-cyan/15 border border-ds-accent-cyan/30 text-ds-accent-cyan flex items-center justify-center text-sm font-semibold shrink-0 shadow-[0_0_18px_rgba(0,188,255,0.25)]"
          >
            {initials || "?"}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="text-ds-text-primary text-sm font-semibold truncate">
            {name}
          </div>
          <div className="text-ds-text-muted text-xs truncate">{email}</div>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    )
  }
)
DsSidebarUser.displayName = "DsSidebar.User"

/* ---------- Stats row ---------- */

const DsSidebarStats = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid grid-cols-2 divide-x divide-ds-border-soft border-b border-ds-border-soft",
      className
    )}
    {...props}
  />
))
DsSidebarStats.displayName = "DsSidebar.Stats"

export interface DsSidebarStatProps {
  value: React.ReactNode
  label: string
}

const DsSidebarStat = React.forwardRef<HTMLDivElement, DsSidebarStatProps>(
  ({ value, label }, ref) => (
    <div ref={ref} className="px-5 py-4 text-center">
      <div className="text-ds-text-primary text-xl font-bold leading-none">
        {value}
      </div>
      <div className="text-ds-text-muted text-[11px] uppercase tracking-wider mt-1">
        {label}
      </div>
    </div>
  )
)
DsSidebarStat.displayName = "DsSidebar.Stat"

/* ---------- Section ---------- */

export interface DsSidebarSectionProps
  extends React.HTMLAttributes<HTMLDivElement> {
  label: string
}

const DsSidebarSection = React.forwardRef<HTMLDivElement, DsSidebarSectionProps>(
  ({ className, label, children, ...props }, ref) => (
    <div ref={ref} className={cn("px-3 py-4", className)} {...props}>
      <div className="px-2 mb-2 text-ds-label tracking-ds-label uppercase font-semibold text-ds-text-muted">
        {label}
      </div>
      <nav className="flex flex-col gap-0.5">{children}</nav>
    </div>
  )
)
DsSidebarSection.displayName = "DsSidebar.Section"

/* ---------- Item ---------- */

export interface DsSidebarItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  icon?: React.ReactNode
  /** Görsel "bu sayfadayız" işareti */
  active?: boolean
  /** Sağda küçük etiket/sayaç (ör. "3") */
  endSlot?: React.ReactNode
  /** Uyarı tonu — hesap silme/çıkış gibi destructive eylemler. */
  tone?: "default" | "danger"
  /** <a> yerine <button> render et — action'lar için */
  asButton?: boolean
}

const DsSidebarItem = React.forwardRef<HTMLAnchorElement, DsSidebarItemProps>(
  (
    {
      className,
      icon,
      active,
      endSlot,
      tone = "default",
      asButton,
      children,
      ...props
    },
    ref
  ) => {
    const base = cn(
      "group relative flex items-center gap-3 rounded-ds-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-panel",
      active
        ? "bg-ds-accent-cyan/12 text-ds-accent-cyan"
        : tone === "danger"
          ? "text-ds-accent-pink hover:bg-ds-accent-pink/10"
          : "text-ds-text-secondary hover:bg-ds-bg-card hover:text-ds-text-primary",
      className
    )

    const inner = (
      <>
        {active && (
          <span
            aria-hidden
            className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r bg-ds-accent-cyan shadow-[0_0_12px_var(--ds-accent-cyan)]"
          />
        )}
        {icon && <span className="w-5 h-5 shrink-0 flex items-center justify-center">{icon}</span>}
        <span className="flex-1 truncate">{children}</span>
        {endSlot && <span className="shrink-0">{endSlot}</span>}
      </>
    )

    if (asButton) {
      // Anchor'un `href`'i yok, <button> render et. Ref tipi gene HTMLAnchorElement
      // olduğu için cast gerekir — `forwardRef` generic'ini tek tutmak daha
      // yalın; tüketici asButton kullandığında ref ile button action alır.
      const { href: _h, ...btnProps } =
        props as React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: string }
      return (
        <button
          type="button"
          className={cn(base, "text-left")}
          {...btnProps}
        >
          {inner}
        </button>
      )
    }

    return (
      <a ref={ref} className={base} {...props}>
        {inner}
      </a>
    )
  }
)
DsSidebarItem.displayName = "DsSidebar.Item"

/* ---------- Compound export ---------- */

type DsSidebarType = typeof DsSidebarRoot & {
  User: typeof DsSidebarUser
  Stats: typeof DsSidebarStats
  Stat: typeof DsSidebarStat
  Section: typeof DsSidebarSection
  Item: typeof DsSidebarItem
}

export const DsSidebar = DsSidebarRoot as DsSidebarType
DsSidebar.User = DsSidebarUser
DsSidebar.Stats = DsSidebarStats
DsSidebar.Stat = DsSidebarStat
DsSidebar.Section = DsSidebarSection
DsSidebar.Item = DsSidebarItem

export { dsSidebarVariants }
