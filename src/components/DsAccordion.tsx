"use client"

import * as React from "react"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import { cnDs as cn } from "./cn"

/**
 * DsAccordion — Radix tabanlı accordion primitive'leri.
 *
 * Named export paterni (shadcn/radix):
 *   <DsAccordionRoot type="single" collapsible>
 *     <DsAccordionItem value="a">
 *       <DsAccordionTrigger>Başlık</DsAccordionTrigger>
 *       <DsAccordionContent>İçerik</DsAccordionContent>
 *     </DsAccordionItem>
 *   </DsAccordionRoot>
 *
 * Renk/radius/spacing tamamen ds-* token'larından. Chevron rotasyonu
 * `data-[state=open]` ile kontrol edilir.
 */
export const DsAccordionRoot = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Root
    ref={ref}
    className={cn("flex flex-col gap-3", className)}
    {...props}
  />
))
DsAccordionRoot.displayName = "DsAccordionRoot"

export const DsAccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => (
  <AccordionPrimitive.Item
    ref={ref}
    className={cn(
      "overflow-hidden rounded-ds-md border border-ds-border-soft bg-ds-bg-card transition-colors",
      "data-[state=open]:border-ds-accent-cyan/40",
      className
    )}
    {...props}
  />
))
DsAccordionItem.displayName = "DsAccordionItem"

export const DsAccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Header className="flex">
    <AccordionPrimitive.Trigger
      ref={ref}
      className={cn(
        "group flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left text-base font-medium text-ds-text-primary transition-colors hover:text-ds-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-ds-bg-main",
        className
      )}
      {...props}
    >
      <span className="flex-1 min-w-0">{children}</span>
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 shrink-0 text-ds-text-muted transition-transform duration-200 ease-out group-data-[state=open]:rotate-180 group-data-[state=open]:text-ds-accent-cyan"
      >
        <path
          d="M6 9l6 6 6-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </AccordionPrimitive.Trigger>
  </AccordionPrimitive.Header>
))
DsAccordionTrigger.displayName = "DsAccordionTrigger"

export const DsAccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <AccordionPrimitive.Content
    ref={ref}
    className="overflow-hidden text-sm text-ds-text-secondary data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
    {...props}
  >
    <div className={cn("border-t border-ds-border-soft px-5 py-4", className)}>
      {children}
    </div>
  </AccordionPrimitive.Content>
))
DsAccordionContent.displayName = "DsAccordionContent"
