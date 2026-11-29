// Vietnamese menu copy for the /menu-preview EN | VI toggle (IMP-12).
//
// Only the fixed strings live here. Drink stories and guest ingredients come
// from Baserow (`web_description_vie`, `web_ingredients_vie`); anything that is
// a per-row value must stay in the row so the bar can edit it without a deploy.
//
// Voice: plain Saigon Vietnamese, same nouns a bartender uses, no hype and no
// exclamation marks. PO copy pass (2026-11-29) settled the flavor tags, mood
// labels and filter chrome below.

/** Flag keys as stored in Baserow `flavor_tags`. Unknown keys fall back to English. */
export const menuTagsVie: Record<string, string> = {
  Aromatic: 'Thơm Dịu',
  Balanced: 'Cân Bằng',
  Bitter: 'Đắng Nhẹ',
  Bold: 'Đậm Đà',
  Botanical: 'Thảo Mộc',
  Citrus: 'Cam Chanh',
  Clean: 'Thanh Vị',
  Coffee: 'Cà Phê',
  Crispy: 'Giòn Tan',
  Earthy: 'Mộc Mạc',
  Effervescent: 'Sủi Tăm',
  Floral: 'Hương Hoa',
  Fruity: 'Trái Cây',
  Herbal: 'Thảo Mộc',
  Nutty: 'Bùi Béo',
  Refreshing: 'Tươi Mát',
  Rich: 'Đầy Đặn',
  Salty: 'Mằn Mặn',
  Savory: 'Đậm Đà',
  Simple: 'Mộc Mạc',
  Smoky: 'Mùi Khói',
  Sour: 'Vị Chua',
  Spiced: 'Cay Ấm',
  'Spirit-Forward': 'Đậm Vị Rượu',
  Sweet: 'Ngọt Dịu',
  Tart: 'Chua Thanh',
  Tropical: 'Nhiệt Đới',
  Velvety: 'Mịn Mượt',
};

/**
 * Baserow `menu_subcategory` headings rendered above a Cocktails group.
 * PO decision (2026-11-29): spirit subcategory headings stay in English in VI.
 */
export const menuSubcategoriesVie: Record<string, string> = {
  'Gin-based': 'Gin-based',
  'Vodka-based': 'Vodka-based',
  'Rum-based': 'Rum-based',
  'Whiskey-based': 'Whiskey-based',
  'Tequila-based': 'Tequila-based',
  'Mixed Spirits': 'Mixed Spirits',
  'Zero Alcohol': 'Zero Alcohol',
  'Signature Cocktails': 'Signature Cocktails',
};

/** Filter bar, card badges and empty state. */
export const menuUiVie = {
  all: 'Tất Cả',
  taste: 'Gu vị',
  spirit: 'Rượu nền',
  clear: 'Bỏ chọn',
  showing: 'Có',
  drinks: 'ly',
  noMatches: 'Chưa có ly nào đúng gu này rồi.',
  clearFilter: 'Xem lại tất cả',
  unavailable: 'Tối nay hết',
  staffFavorite: 'bọn mình thích',
  featuredTitle: 'Đặc Biệt Tối Nay',
  featuredSub: 'Món mới, vị theo mùa, hoặc ly bọn mình tâm đắc nhất.',
} as const;
