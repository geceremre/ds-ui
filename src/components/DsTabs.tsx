"use client"

import * as React from "react"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import { cnDs as cn } from "./cn"

export const DsTabs = TabsPrimitive.Root

export const DsTabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex h-11 items-center justify-center rounded-ds-pill bg-ds-bg-panel border border-ds-border-soft p-1 text-ds-text-muted",
      className
    )}
    {...props}
  />
))
DsTabsList.displayName = "DsTabsList"

export const DsTabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-ds-pill px-5 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-ds-bg-elevated data-[state=active]:text-ds-text-primary data-[state=active]:shadow-sm hover:text-ds-text-secondary",
      className
    )}
    {...props}
  />
))
DsTabsTrigger.displayName = "DsTabsTrigger"

export const DsTabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-accent-cyan rounded-ds-md",
      className
    )}
    {...props}
  />
))
DsTabsContent.displayName = "DsTabsContent"
