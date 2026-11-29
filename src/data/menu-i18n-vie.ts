// Vietnamese menu copy for the /menu-preview EN | VI toggle (IMP-12).
//
// Only the fixed strings live here. Drink stories and guest ingredients come
// from Baserow (`web_description_vie`, `web_ingredients_vie`); anything that is
// a per-row value must stay in the row so the bar can edit it without a deploy.
//
// Voice: plain Saigon Vietnamese, same nouns a bartender uses, no hype and no
// exclamation marks. Final wording review is tracked on IMP-12 checklist 64
// (brand-marketing, Grounded Confidant guide).

/** Flag keys as stored in Baserow `flavor_tags`. Unknown keys fall back to English. */
export const menuTagsVie: Record<string, string> = {
  Aromatic: 'Thơm Hương',
  Balanced: 'Cân Bằng',
  Bitter: 'Đắng',
  Bold: 'Mạnh Vị',
  Botanical: 'Thực Vật',
  Citrus: 'Cam Chanh',
  Clean: 'Trong Trẻo',
  Coffee: 'Cà Phê',
  Crispy: 'Giòn Rụm',
  Earthy: 'Mùi Đất',
  Effervescent: 'Sủi Bọt',
  Floral: 'Hương Hoa',
  Fruity: 'Trái Cây',
  Herbal: 'Thảo Dược',
  Nutty: 'Béo Hạt',
  Refreshing: 'Sảng Khoái',
  Rich: 'Tròn Vị',
  Salty: 'Vị Mặn',
  Savory: 'Đậm Vị',
  Simple: 'Mộc Mạc',
  Smoky: 'Khói',
  Sour: 'Chua',
  Spiced: 'Cay Nồng',
  'Spirit-Forward': 'Nặng Cồn',
  Sweet: 'Ngọt',
  Tart: 'Chát',
  Tropical: 'Nhiệt Đới',
  Velvety: 'Mịn Mượt',
};

/** Baserow `menu_subcategory` headings rendered above a Cocktails group. */
export const menuSubcategoriesVie: Record<string, string> = {
  'Gin-based': 'Nền Gin',
  'Vodka-based': 'Nền Vodka',
  'Rum-based': 'Nền Rum',
  'Whiskey-based': 'Nền Whiskey',
  'Tequila-based': 'Nền Tequila',
  'Mixed Spirits': 'Nhiều Loại',
  'Zero Alcohol': 'Không Cồn',
  'Signature Cocktails': 'Cocktail Chữ Ký',
};

/** Filter bar, card badges and empty state. */
export const menuUiVie = {
  all: 'Tất Cả',
  taste: 'Vị',
  spirit: 'Nền',
  clear: 'Xoá',
  showing: 'Đang hiện',
  drinks: 'ly',
  noMatches: 'Không có ly nào khớp bộ lọc.',
  clearFilter: 'Xoá bộ lọc',
  unavailable: 'Tạm hết',
  staffFavorite: 'quán thích',
  featuredTitle: 'Nổi Bật & Đặc Biệt',
  featuredSub: 'Ly mới, món theo mùa, và gợi ý tối nay.',
} as const;
