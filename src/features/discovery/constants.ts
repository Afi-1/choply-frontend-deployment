// Must match AREAS and CUISINES in the backend's src/models/Restaurant.ts
export const AREAS = ['Legon campus', 'East Legon', 'Okponglo', 'Madina'] as const
export const CUISINES = ['Local', 'Continental', 'Snacks'] as const


// Matches priceLevel on the backend: 1 = cheap, 2 = mid, 3 = pricey
export const PRICE_LEVELS = [
  { value: '1', label: '₵ Cheap' },
  { value: '2', label: '₵₵ Mid' },
  { value: '3', label: '₵₵₵ Pricey' },
] as const