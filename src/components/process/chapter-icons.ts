import type { ComponentType, SVGProps } from "react";

import type { ProcessChapterId } from "@/content/chicory-process";
import { IconCup, IconFlame, IconLeaf, IconSun } from "@/components/ui/icons";

/** One icon per chapter, shared by the home overview and the process page stem. */
export const chapterIcons: Record<ProcessChapterId, ComponentType<SVGProps<SVGSVGElement>>> = {
  field: IconLeaf,
  drying: IconSun,
  roasting: IconFlame,
  dispatch: IconCup,
};

/** Anchor of a chapter on the process page. */
export const chapterAnchor = (id: ProcessChapterId) => `process-${id}`;
