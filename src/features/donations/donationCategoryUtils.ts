import type { DonationCategory } from "../../types";

export function getDonationCategoryName(category: DonationCategory, language: string): string {
  const localizedName = language.startsWith("bn")
    ? category.name_bn
    : language.startsWith("ar")
      ? category.name_ar
      : category.name_en;
  return localizedName?.trim() || category.name_en || category.slug;
}

export function getDonationCategoryDescription(category: DonationCategory, language: string): string {
  const localizedDescription = language.startsWith("bn")
    ? category.description_bn
    : language.startsWith("ar")
      ? category.description_ar
      : category.description_en;
  return localizedDescription?.trim()
    || category.description_en?.trim()
    || "";
}

