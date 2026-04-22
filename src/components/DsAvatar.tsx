"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cnDs as cn } from "./cn"

/**
 * DsAvatar — kullanıcı veya yazar görseli için kare-yuvarlak avatar.
 *
 * - `src` verilirse <img> kullanılır, aksi halde `name`'ten ilk iki harf
 *   büyütülerek "initials fallback" gösterilir.
 * - `accent` prop'u verildiğinde dış halka (ring) ilgili token ile renklendirilir.
 * - Tüm renk/spacing/radius değerleri token'larla ifade edilir.
 */
const dsAvatarVariants = cva(
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-ds-bg-elevated text-ds-text-primary font-semibold select-none",
  {
    variants: {
      size: {
        sm: "h-8 w-8 text-xs",
        md: "h-10 w-10 text-sm",
        lg: "h-14 w-14 text-base",
        xl: "h-20 w-20 text-lg",
      },
      accent: {
        none: "",
        cyan: "ring-2 ring-ds-accent-cyan ring-offset-2 ring-offset-ds-bg-main",
        violet: "ring-2 ring-ds-accent-violet ring-offset-2 ring-offset-ds-bg-main",
        pink: "ring-2 ring-ds-accent-pink ring-offset-2 ring-offset-ds-bg-main",
        blue: "ring-2 ring-ds-accent-blue ring-offset-2 ring-offset-ds-bg-main",
      },
    },
    defaultVariants: {
      size: "md",
      accent: "none",
    },
  }
)

/**
 * `name` içindeki kelimelerin baş harflerini birleştirir (maks. 2).
 * "Emre Geçer" → "EG", "eGitim" → "E".
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0]!.charAt(0).toUpperCase()
  return (parts[0]!.charAt(0) + parts[parts.length - 1]!.charAt(0)).toUpperCase()
}

export interface DsAvatarProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children">,
    VariantProps<typeof dsAvatarVariants> {
  src?: string
  alt?: string
  name: string
}

export const DsAvatar = React.forwardRef<HTMLSpanElement, DsAvatarProps>(
  ({ className, size, accent, src, alt, name, ...props }, ref) => {
    const [errored, setErrored] = React.useState(false)
    const showImage = Boolean(src) && !errored

    return (
      <span
        ref={ref}
        className={cn(dsAvatarVariants({ size, accent }), className)}
        {...props}
      >
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt ?? name}
            className="h-full w-full object-cover"
            onError={() => setErrored(true)}
          />
        ) : (
          <span aria-label={name}>{getInitials(name)}</span>
        )}
      </span>
    )
  }
)
DsAvatar.displayName = "DsAvatar"

export { dsAvatarVariants }
