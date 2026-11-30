export interface CategoryMeta {
  name: string;
  /** Heading shown when the menu language is Vietnamese (/menu-preview only). */
  nameVie: string;
  description: string;
  descriptionVie: string;
  order: number;
}

// PO decision (2026-11-29): category headers and subtitles stay in English in
// both languages. The `*Vie` fields intentionally mirror the English strings so
// the VI toggle never shows a translated category name.
export const categories: CategoryMeta[] = [
  {
    name: "Signature",
    nameVie: "Signatures",
    description: "Honest concoctions poured with genuine care.",
    descriptionVie: "Honest concoctions poured with genuine care.",
    order: 1,
  },
  {
    name: "Zero Alcohol",
    nameVie: "Zero Alcohol",
    description: "All the craft, zero proof — for slow nights and clear heads.",
    descriptionVie: "All the craft, zero proof — for slow nights and clear heads.",
    order: 2,
  },
  {
    name: "Cocktails",
    nameVie: "Cocktails",
    description: "Comforting classics and unpretentious pours.",
    descriptionVie: "Comforting classics and unpretentious pours.",
    order: 3,
  },
  {
    name: "Mixed Beers",
    nameVie: "Mixed Beers",
    description: "Cold beers mixed the way the regulars like them.",
    descriptionVie: "Cold beers mixed the way the regulars like them.",
    order: 4,
  },
  {
    name: "Snacks",
    nameVie: "Snacks",
    description: "Simple bites to soak up the drinks.",
    descriptionVie: "Simple bites to soak up the drinks.",
    order: 5,
  },
  {
    name: "Archived",
    nameVie: "Lưu Trữ",
    description: "Internal samples — not shown on the menu.",
    descriptionVie: "Mẫu nội bộ — không hiển thị trên menu.",
    order: 99,
  },
];
