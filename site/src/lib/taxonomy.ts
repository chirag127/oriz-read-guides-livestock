// Hub taxonomy: 3 categories and 10 subcategories.
// Listing URLs: /blog/livestock/<category>/ and /blog/livestock/<category>/<subcategory>/. Post URLs stay flat.

export interface Subcategory {
  readonly slug: string;
  readonly title: string;
}

export interface Category {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly subcategories: readonly Subcategory[];
}

const sub = (slug: string, title: string): Subcategory => ({ slug, title });

export const CATEGORIES: readonly Category[] = [
  {
    slug: 'animals',
    title: 'Animal care',
    description: 'Day-to-day care of cattle, buffalo, goats and backyard poultry.',
    subcategories: [sub('cattle', 'Cattle'), sub('buffalo', 'Buffalo'), sub('goats', 'Goats'), sub('poultry', 'Poultry')],
  },
  {
    slug: 'health',
    title: 'Animal health',
    description: 'Common diseases, vaccination basics and where to call for veterinary help.',
    subcategories: [sub('diseases', 'Common diseases'), sub('vaccination', 'Vaccination'), sub('helplines', 'Veterinary helplines')],
  },
  {
    slug: 'farm-business',
    title: 'Feed, dairy and schemes',
    description: 'Feeding, running a dairy as a business, and central government schemes and credit.',
    subcategories: [sub('feed', 'Feed and fodder'), sub('dairy-business', 'Dairy business'), sub('schemes', 'Government schemes')],
  },
];

export function findCategory(slug: string): Category | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}

export function findSubcategory(categorySlug: string, subSlug: string): Subcategory | undefined {
  return findCategory(categorySlug)?.subcategories.find((s) => s.slug === subSlug);
}

export function categoryHref(categorySlug: string): string {
  return `/${categorySlug}/`;
}

export function subcategoryHref(categorySlug: string, subSlug: string): string {
  return `/${categorySlug}/${subSlug}/`;
}

export function postHref(slug: string): string {
  return `/${slug}/`;
}
