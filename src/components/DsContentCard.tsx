import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsContentCard — "notched thumbnail" tarzı içerik/ürün kartı.
 *
 * Tasarım: kategori etiketi görselin sol-üstüne **oyulmuş** gibi oturur.
 * Ters radial mask tekniği (globals.css'teki `.ds-card-notch` class'ı).
 *
 * NOT: React Context **kullanmıyoruz** — Next.js RSC client manifest'inde
 * createContext ile "use client" kombinasyonu modül serileştirme hatası
 * veriyor. Onun yerine accent her sub-component'e **prop olarak** taşınır.
 * Tüketici için küçük bir DX maliyeti, ama RSC uyumlu.
 *
 * Kullanım:
 * ```tsx
 * <DsContentCard>
 *   <DsContentCardThumbnail src="..." hoverSrc="..." alt="...">
 *     <DsContentCardCategory>Blog</DsContentCardCategory>
 *   </DsContentCardThumbnail>
 *   <DsContentCardHeader>
 *     <DsContentCardTitle>Başlık</DsContentCardTitle>
 *     <DsContentCardPrice accent="cyan">₺2,000</DsContentCardPrice>
 *   </DsContentCardHeader>
 *   <DsContentCardDescription>…</DsContentCardDescription>
 *   <DsContentCardTags>
 *     <DsContentCardTag accent="cyan">Tag A</DsContentCardTag>
 *   </DsContentCardTags>
 *   <DsContentCardAction accent="cyan" href="/read">Oku</DsContentCardAction>
 * </DsContentCard>
 * ```
 */

export type DsAccent = "cyan" | "violet" | "pink" | "blue"

const accentBgMap: Record<DsAccent, string> = {
  cyan: "bg-ds-accent-cyan",
  violet: "bg-ds-accent-violet",
  pink: "bg-ds-accent-pink",
  blue: "bg-ds-accent-blue",
}

const accentTextOnAccentMap: Record<DsAccent, string> = {
  cyan: "text-ds-bg-main",
  violet: "text-ds-text-primary",
  pink: "text-ds-text-primary",
  blue: "text-ds-text-primary",
}

const accentSoftMap: Record<DsAccent, string> = {
  cyan: "bg-ds-accent-cyan/10 text-ds-accent-cyan",
  violet: "bg-ds-accent-violet/10 text-ds-accent-violet",
  pink: "bg-ds-accent-pink/10 text-ds-accent-pink",
  blue: "bg-ds-accent-blue/10 text-ds-accent-blue",
}

/* ============================================================ */
/* Root                                                         */
/* ============================================================ */

export interface DsContentCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  elevated?: boolean
}

export const DsContentCard = React.forwardRef<HTMLElement, DsContentCardProps>(
  ({ className, elevated, style, children, ...props }, ref) => (
    <article
      ref={ref}
      className={cn(
        // flex-col: thumbnail + içerik + action dikey akar
        // h-full: grid parent'ının yükseklik zorlamasıyla kartlar eşit uzar
        // gap-3: sabit dikey ritim (thumbnail → header → description → tags → action)
        "flex flex-col gap-3 h-full text-ds-text-primary shadow-[0_20px_40px_-14px_rgba(0,0,0,0.45)]",
        elevated ? "bg-ds-bg-elevated" : "bg-ds-bg-card",
        className
      )}
      style={{
        padding: "var(--ds-card-padding)",
        borderRadius: "var(--ds-card-radius)",
        ...style,
      }}
      {...props}
    >
      {children}
    </article>
  )
)
DsContentCard.displayName = "DsContentCard"

/* ============================================================ */
/* Thumbnail + Category (notch)                                 */
/* ============================================================ */

/**
 * Thumbnail aspect ratio variants.
 * - square:   1:1  (ürün kartları, article thumbnails)
 * - wide:     16:9 (video, makale kapak)
 * - portrait: 3:4  (kitap, poster)
 * - banner:   21:9 (hero card, öne çıkan)
 */
const thumbnailVariants = cva("w-full", {
  variants: {
    aspect: {
      square: "aspect-square",
      wide: "aspect-video", // 16:9 (Tailwind built-in)
      portrait: "aspect-[3/4]",
      banner: "aspect-[21/9]",
    },
  },
  defaultVariants: { aspect: "square" },
})

export interface DsContentCardThumbnailProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof thumbnailVariants> {
  src: string
  hoverSrc?: string
  alt: string
  priority?: boolean
  children?: React.ReactNode
}

export const DsContentCardThumbnail = React.forwardRef<
  HTMLDivElement,
  DsContentCardThumbnailProps
>(
  (
    { className, src, hoverSrc, alt, priority, aspect, children, ...props },
    ref
  ) => (
    <div
      ref={ref}
      className={cn("relative", className)}
      style={{ borderRadius: "var(--ds-card-inner)" }}
      {...props}
    >
      {hoverSrc ? (
        <div
          className={cn("ds-card-thumb-swap", thumbnailVariants({ aspect }))}
          style={{ borderRadius: "var(--ds-card-inner)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hoverSrc} alt="" aria-hidden loading="lazy" />
        </div>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={cn(
            thumbnailVariants({ aspect }),
            "object-cover"
          )}
          style={{ borderRadius: "var(--ds-card-inner)" }}
        />
      )}
      {children}
    </div>
  )
)
DsContentCardThumbnail.displayName = "DsContentCardThumbnail"

export const DsContentCardCategory = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, children, ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "ds-card-notch absolute top-0 left-0 z-10 inline-flex items-center text-ds-label tracking-ds-label uppercase font-semibold text-ds-text-secondary max-w-[70%] px-4 py-3",
      className
    )}
    {...props}
  >
    {children}
  </span>
))
DsContentCardCategory.displayName = "DsContentCardCategory"

/* ============================================================ */
/* Header + Title                                               */
/* ============================================================ */

export const DsContentCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  // pt-3 yok — parent flex-col'un gap-3'ü zaten üst boşluğu veriyor.
  <div
    ref={ref}
    className={cn("flex items-center justify-between gap-3 px-3", className)}
    {...props}
  />
))
DsContentCardHeader.displayName = "DsContentCardHeader"

export const DsContentCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-base sm:text-lg font-semibold leading-snug text-ds-text-primary",
      className
    )}
    {...props}
  />
))
DsContentCardTitle.displayName = "DsContentCardTitle"

/* ============================================================ */
/* Price (accent prop)                                          */
/* ============================================================ */

export interface DsContentCardPriceProps
  extends React.HTMLAttributes<HTMLSpanElement> {
  accent?: DsAccent
}

export const DsContentCardPrice = React.forwardRef<
  HTMLSpanElement,
  DsContentCardPriceProps
>(({ className, accent = "cyan", ...props }, ref) => (
  <span
    ref={ref}
    className={cn(
      "rounded-ds-pill px-3 py-1.5 text-sm font-semibold whitespace-nowrap tabular-nums",
      accentBgMap[accent],
      accentTextOnAccentMap[accent],
      className
    )}
    {...props}
  />
))
DsContentCardPrice.displayName = "DsContentCardPrice"

/* ============================================================ */
/* Description                                                  */
/* ============================================================ */

export const DsContentCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn(
      "text-sm leading-relaxed text-ds-text-secondary px-3 line-clamp-3",
      className
    )}
    {...props}
  />
))
DsContentCardDescription.displayName = "DsContentCardDescription"

/* ============================================================ */
/* Tags + Tag (accent prop)                                     */
/* ============================================================ */

export const DsContentCardTags = React.forwardRef<
  HTMLUListElement,
  React.HTMLAttributes<HTMLUListElement>
>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn("flex flex-wrap gap-2 px-3", className)} {...props} />
))
DsContentCardTags.displayName = "DsContentCardTags"

export interface DsContentCardTagProps
  extends React.HTMLAttributes<HTMLLIElement> {
  accent?: DsAccent
}

export const DsContentCardTag = React.forwardRef<
  HTMLLIElement,
  DsContentCardTagProps
>(({ className, accent = "cyan", ...props }, ref) => (
  <li
    ref={ref}
    className={cn(
      "rounded-ds-pill px-3 py-1 text-xs font-medium",
      accentSoftMap[accent],
      className
    )}
    {...props}
  />
))
DsContentCardTag.displayName = "DsContentCardTag"

/* ============================================================ */
/* Action (accent prop)                                         */
/* ============================================================ */

export interface DsContentCardActionProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  accent?: DsAccent
}

export const DsContentCardAction = React.forwardRef<
  HTMLAnchorElement,
  DsContentCardActionProps
>(({ className, accent = "cyan", ...props }, ref) => (
  // mt-auto: flex-col kart içinde Action dibe sabitlenir — kartlar eşit yükseklikte
  // ve farklı aspect'li thumbnail'lar olsa da butonlar hizalı durur.
  <a
    ref={ref}
    className={cn(
      "mx-3 mb-3 mt-auto inline-flex items-center justify-center gap-2 rounded-ds-pill px-5 py-3 text-sm font-semibold transition-colors hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-main",
      accentBgMap[accent],
      accentTextOnAccentMap[accent],
      className
    )}
    {...props}
  />
))
DsContentCardAction.displayName = "DsContentCardAction"
