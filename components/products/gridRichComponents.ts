import type { ComponentType } from "react";
import type { GridRichComponentType } from "@/lib/catalog/gridConfig";
import { PromotionalBanner } from "./PromotionalBanner";

export const gridRichComponents: Record<GridRichComponentType, ComponentType> = {
  "promotional-banner": PromotionalBanner,
};
