"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { cnDs as cn } from "./cn"

/**
 * DsDialog — Radix tabanlı modal primitive'leri.
 *
 * Named export paterni (shadcn/radix benzeri):
 *   <DsDialogRoot>
 *     <DsDialogTrigger asChild>
 *       <DsButton>Aç</DsButton>
 *     </DsDialogTrigger>
 *     <DsDialogContent>
 *       <DsDialogHeader>
 *         <DsDialogTitle>Başlık</DsDialogTitle>
 *         <DsDialogDescription>Açıklama</DsDialogDescription>
 *       </DsDialogHeader>
 *       <DsDialogFooter>
 *         <DsDialogClose asChild><DsButton>Kapat</DsButton></DsDialogClose>
 *       </DsDialogFooter>
 *     </DsDialogContent>
 *   </DsDialogRoot>
 *
 * NOT: Namespace obje (`DsDialog.Root`) paterni, RSC client manifest'in
 * `Module#Export#Property` zincirini çözememesi nedeniyle 500 hatasına
 * yol açar. Bu yüzden her parça top-level named export olarak dışa aktarılır.
 * Overlay: ds-bg-main/70 + blur. Content: cyan focus ring + animasyonlar
 * tailwind.config.js'teki `ds-dialog-*` keyframe'lerinden gelir.
 */
export const DsDialogRoot = DialogPrimitive.Root
export const DsDialogTrigger = DialogPrimitive.Trigger
export const DsDialogPortal = DialogPrimitive.Portal
export const DsDialogClose = DialogPrimitive.Close

export const DsDialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-ds-bg-main/70 backdrop-blur-sm",
      "data-[state=open]:animate-ds-dialog-overlay-in data-[state=closed]:animate-ds-dialog-overlay-out",
      className
    )}
    {...props}
  />
))
DsDialogOverlay.displayName = "DsDialogOverlay"

export interface DsDialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
  /** Sağ üstteki "x" butonunu gizle (özel alt-layout'lar için) */
  hideCloseButton?: boolean
}

export const DsDialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DsDialogContentProps
>(({ className, children, hideCloseButton, ...props }, ref) => (
  <DsDialogPortal>
    <DsDialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        "fixed left-[50%] top-[50%] z-50 grid w-[calc(100%-2rem)] max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 rounded-ds-lg border border-ds-border-soft bg-ds-bg-card p-6 text-ds-text-primary shadow-2xl",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan",
        "data-[state=open]:animate-ds-dialog-content-in data-[state=closed]:animate-ds-dialog-content-out",
        className
      )}
      {...props}
    >
      {/* Cyan glow accent — üst kenardan çıkan ince ışık çizgisi */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-ds-accent-cyan to-transparent opacity-60"
      />
      {children}
      {!hideCloseButton && (
        <DialogPrimitive.Close
          aria-label="Kapat"
          className="absolute right-4 top-4 rounded-ds-sm p-1.5 text-ds-text-muted transition-colors hover:bg-ds-bg-elevated hover:text-ds-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </DialogPrimitive.Close>
      )}
    </DialogPrimitive.Content>
  </DsDialogPortal>
))
DsDialogContent.displayName = "DsDialogContent"

export const DsDialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col gap-1.5", className)} {...props} />
)
DsDialogHeader.displayName = "DsDialogHeader"

export const DsDialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end sm:gap-3",
      className
    )}
    {...props}
  />
)
DsDialogFooter.displayName = "DsDialogFooter"

export const DsDialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-tight tracking-tight text-ds-text-primary",
      className
    )}
    {...props}
  />
))
DsDialogTitle.displayName = "DsDialogTitle"

export const DsDialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-sm text-ds-text-secondary", className)}
    {...props}
  />
))
DsDialogDescription.displayName = "DsDialogDescription"
