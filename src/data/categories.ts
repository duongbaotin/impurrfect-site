export interface CategoryMeta {
  name: string;
  /** Heading shown when the menu language is Vietnamese (/menu-preview only). */
  nameVie: string;
  description: string;
  descriptionVie: string;
  order: number;
}

export const categories: CategoryMeta[] = [
  {
    name: "Signature",
    nameVie: "Món Chữ Ký",
    description: "Honest concoctions poured with genuine care.",
    descriptionVie: "Pha chế thật lòng, chăm từng ly một.",
    order: 1,
  },
  {
    name: "Zero Alcohol",
    nameVie: "Không Cồn",
    description: "All the craft, zero proof — for slow nights and clear heads.",
    descriptionVie: "Đủ vị, không cồn — cho đêm chậm và cái đầu tỉnh.",
    order: 2,
  },
  {
    name: "Cocktails",
    nameVie: "Cocktail",
    description: "Comforting classics and unpretentious pours.",
    descriptionVie: "Ly kinh điển dễ uống, không màu mè.",
    order: 3,
  },
  {
    name: "Mixed Beers",
    nameVie: "Bia Pha",
    description: "Cold beers mixed the way the regulars like them.",
    descriptionVie: "Bia lạnh pha đúng kiểu khách quen vẫn gọi.",
    order: 4,
  },
  {
    name: "Snacks",
    nameVie: "Món Nhắm",
    description: "Simple bites to soak up the drinks.",
    descriptionVie: "Món ăn kèm đơn giản để đưa cay.",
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
