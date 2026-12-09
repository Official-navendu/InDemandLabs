import type { IndustrySlug } from "./industries"
import { flagshipIndustriesA } from "./flagship-industries-a"
import { flagshipIndustriesB } from "./flagship-industries-b"
import type { FlagshipIndustryPageData } from "./flagship-industry-types"

export type { FlagshipIndustryPageData } from "./flagship-industry-types"

export const flagshipIndustries: Record<IndustrySlug, FlagshipIndustryPageData> = {
  ...flagshipIndustriesA,
  ...flagshipIndustriesB,
}
