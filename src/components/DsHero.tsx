import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsHero — compound hero section.
 *
 * Kullanım:
 * <DsHero align="left">
 *   <DsHero.Eyebrow dotColor="cyan">Design System · v0.1</DsHero.Eyebrow>
 *   <DsHero.Title>
 *     Premium <span className="text-ds-accent-cyan">dark</span> surfaces.
 *   </DsHero.Title>
 *   <DsHero.Description>Alt metin buraya.</DsHero.Description>
 *   <DsHero.Actions>
 *     <DsButton>Başla</DsButton>
 *     <DsButton variant="secondary">İncele</DsButton>
 *   </DsHero.Actions>
 * </DsHero>
 */

const dsHeroVariants = cva("relative", {
  variants: {
    align: {
      left: "text-left",
      center: "text-center items-center",
    },
    spacing: {
      tight: "space-y-4",
      default: "space-y-6",
      loose: "space-y-8",
    },
  },
  defaultVariants: {
    align: "left",
    spacing: "default",
  },
})

export interface DsHeroProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof dsHeroVariants> {}

const DsHeroRoot = React.forwardRef<HTMLElement, DsHeroProps>(
  ({ className, align, spacing, children, ...props }, ref) => (
    <section
      ref={ref}
      className={cn(
        dsHeroVariants({ align, spacing }),
        align === "center" && "flex flex-col",
        className
      )}
      {...props}
    >
      {children}
    </section>
  )
)
DsHeroRoot.displayName = "DsHero"

/* ---------- Eyebrow (pill badge) ---------- */

export interface DsHeroEyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  dotColor?: "cyan" | "violet" | "pink" | "blue"
}

const dotColorMap = {
  cyan: "bg-ds-accent-cyan shadow-[0_0_12px_var(--ds-accent-cyan)]",
  violet: "bg-ds-accent-violet shadow-[0_0_12px_var(--ds-accent-violet)]",
  pink: "bg-ds-accent-pink shadow-[0_0_12px_var(--ds-accent-pink)]",
  blue: "bg-ds-accent-blue shadow-[0_0_12px_var(--ds-accent-blue)]",
} as const

const DsHeroEyebrow = React.forwardRef<HTMLSpanElement, DsHeroEyebrowProps>(
  ({ className, dotColor, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(
        "inline-flex items-center gap-2 rounded-ds-pill border border-ds-border-soft bg-ds-bg-panel/60 px-4 py-2 text-ds-label tracking-ds-label uppercase font-medium text-ds-text-secondary",
        className
      )}
      {...props}
    >
      {dotColor && (
        <span aria-hidden className={cn("h-2 w-2 rounded-full", dotColorMap[dotColor])} />
      )}
      {children}
    </span>
  )
)
DsHeroEyebrow.displayName = "DsHero.Eyebrow"

/* ---------- Title ---------- */

const DsHeroTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h1
    ref={ref}
    className={cn("text-ds-hero text-ds-text-primary max-w-3xl", className)}
    {...props}
  />
))
DsHeroTitle.displayName = "DsHero.Title"

/* ---------- Description ---------- */

const DsHeroDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-ds-body text-ds-text-secondary max-w-2xl", className)}
    {...props}
  />
))
DsHeroDescription.displayName = "DsHero.Description"

/* ---------- Actions ---------- */

const DsHeroActions = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-wrap items-center gap-3", className)}
    {...props}
  />
))
DsHeroActions.displayName = "DsHero.Actions"

/* ---------- Compound export ---------- */

type DsHeroType = typeof DsHeroRoot & {
  Eyebrow: typeof DsHeroEyebrow
  Title: typeof DsHeroTitle
  Description: typeof DsHeroDescription
  Actions: typeof DsHeroActions
}

export const DsHero = DsHeroRoot as DsHeroType
DsHero.Eyebrow = DsHeroEyebrow
DsHero.Title = DsHeroTitle
DsHero.Description = DsHeroDescription
DsHero.Actions = DsHeroActions

export { dsHeroVariants }
