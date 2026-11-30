import type { MenuItemData } from './menu';

export interface MenuMood {
  key: string;
  label: string;
  /** Shown when the menu language is Vietnamese (/menu-preview toggle). */
  labelVie?: string;
}

export interface MenuSpirit {
  key: string;
  label: string;
  /** Shown when the menu language is Vietnamese (/menu-preview toggle). */
  labelVie?: string;
}

// Preview-only mood pills. Most are tag matches; Staff Favorites comes from
// `featured`. Zero Alcohol is a first-class category.
export const menuMoods: MenuMood[] = [
  { key: 'featured', label: '★ Staff Favorites', labelVie: '★ Staff Favorites' },
  { key: 'refreshing', label: 'Refreshing', labelVie: 'Tươi Mát' },
  { key: 'spirit', label: 'Spirit-Forward', labelVie: 'Đậm Rượu' },
  { key: 'sour-tart', label: 'Sour & Tart', labelVie: 'Chua Thanh & Dịu' },
  { key: 'sweet-fruity', label: 'Sweet & Fruity', labelVie: 'Ngọt Dịu & Trái Cây' },
  { key: 'savory-spiced', label: 'Savory & Spiced', labelVie: 'Đậm Đà & Cay Ấm' },
];

// Base spirits matching Cocktails `subcategory` values.
export const menuSpirits: MenuSpirit[] = [
  { key: 'Whiskey-based', label: 'Whiskey' },
  { key: 'Gin-based', label: 'Gin' },
  { key: 'Rum-based', label: 'Rum' },
  { key: 'Vodka-based', label: 'Vodka' },
  { key: 'Tequila-based', label: 'Tequila' },
  { key: 'Mixed Spirits', label: 'Mixed Spirits', labelVie: 'Mixed Spirits' },
];

type MoodSource = Pick<MenuItemData, 'featured' | 'tags' | 'subcategory'>;

export function moodKeysFor(item: MoodSource): string[] {
  const tags = new Set(item.tags ?? []);
  const moods: string[] = [];

  if (item.featured) moods.push('featured');
  if (tags.has('Refreshing')) moods.push('refreshing');
  if (tags.has('Spirit-Forward')) moods.push('spirit');
  if (tags.has('Sour') || tags.has('Tart')) moods.push('sour-tart');
  if (tags.has('Sweet') || tags.has('Fruity')) moods.push('sweet-fruity');
  if (tags.has('Savory') || tags.has('Spiced')) moods.push('savory-spiced');

  return moods;
}
