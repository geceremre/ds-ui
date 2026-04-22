/**
 * @emregecer/obsidian-theme — Dark SaaS design system
 *
 * React component kütüphanesi. Token-driven; globals.css'e `tokens.css`'i
 * import etmen + tailwind.config.js'e `tailwind-preset`'i eklemen yeterli.
 *
 * @see README.md — kurulum rehberi
 * @see tokens.css — CSS variable tanımları
 * @see tailwind-preset — Tailwind extend config
 */

// ========== Utility ==========
export { cnDs } from "./components/cn"

// ========== Primitives ==========
export { DsButton, dsButtonVariants } from "./components/DsButton"
export type { DsButtonProps } from "./components/DsButton"

export {
  DsCard,
  DsCardHeader,
  DsCardTitle,
  DsCardBody,
  dsCardVariants,
} from "./components/DsCard"
export type { DsCardProps } from "./components/DsCard"

export { DsBadge, dsBadgeVariants } from "./components/DsBadge"
export type { DsBadgeProps } from "./components/DsBadge"

export { DsInput, dsInputVariants } from "./components/DsInput"
export type { DsInputProps } from "./components/DsInput"

export { DsTextarea, dsTextareaVariants } from "./components/DsTextarea"
export type { DsTextareaProps } from "./components/DsTextarea"

export { DsLabel, dsLabelVariants } from "./components/DsLabel"
export type { DsLabelProps } from "./components/DsLabel"

export { DsAvatar, dsAvatarVariants } from "./components/DsAvatar"
export type { DsAvatarProps } from "./components/DsAvatar"

export { DsAlert, dsAlertVariants } from "./components/DsAlert"
export type { DsAlertProps } from "./components/DsAlert"

export { DsProgress, dsProgressBarVariants } from "./components/DsProgress"
export type { DsProgressProps } from "./components/DsProgress"

export { DsSectionLabel } from "./components/DsSectionLabel"
export type { DsSectionLabelProps } from "./components/DsSectionLabel"

export { DsGrid, dsGridVariants } from "./components/DsGrid"
export type { DsGridProps } from "./components/DsGrid"

// ========== Radix-based (client components) ==========
export { DsSwitch } from "./components/DsSwitch"

export {
  DsTabs,
  DsTabsList,
  DsTabsTrigger,
  DsTabsContent,
} from "./components/DsTabs"

export {
  DsSelect,
  DsSelectGroup,
  DsSelectValue,
  DsSelectTrigger,
  DsSelectContent,
  DsSelectLabel,
  DsSelectItem,
  DsSelectSeparator,
} from "./components/DsSelect"

export {
  DsAccordionRoot,
  DsAccordionItem,
  DsAccordionTrigger,
  DsAccordionContent,
} from "./components/DsAccordion"

export {
  DsDialogRoot,
  DsDialogTrigger,
  DsDialogPortal,
  DsDialogClose,
  DsDialogOverlay,
  DsDialogContent,
  DsDialogHeader,
  DsDialogFooter,
  DsDialogTitle,
  DsDialogDescription,
} from "./components/DsDialog"
export type { DsDialogContentProps } from "./components/DsDialog"

// ========== Composed ==========
export { DsHero, dsHeroVariants } from "./components/DsHero"
export type { DsHeroProps, DsHeroEyebrowProps } from "./components/DsHero"

export {
  DsContentCard,
  DsContentCardThumbnail,
  DsContentCardCategory,
  DsContentCardHeader,
  DsContentCardTitle,
  DsContentCardPrice,
  DsContentCardDescription,
  DsContentCardTags,
  DsContentCardTag,
  DsContentCardAction,
} from "./components/DsContentCard"
export type {
  DsAccent,
  DsContentCardProps,
  DsContentCardThumbnailProps,
  DsContentCardPriceProps,
  DsContentCardTagProps,
  DsContentCardActionProps,
} from "./components/DsContentCard"

export { DsSidebar, dsSidebarVariants } from "./components/DsSidebar"
export type {
  DsSidebarProps,
  DsSidebarUserProps,
  DsSidebarStatProps,
  DsSidebarSectionProps,
  DsSidebarItemProps,
} from "./components/DsSidebar"
