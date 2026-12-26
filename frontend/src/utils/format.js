export function formatINR(amount) {
  if (amount === null || amount === undefined) return ''
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const MENS_CATEGORY_LABELS = {
  't-shirts': 'T-Shirts',
  'shirts': 'Shirts',
  'jeans': 'Jeans',
  'trousers': 'Trousers',
  'hoodies-sweatshirts': 'Hoodies & Sweatshirts',
  'jackets': 'Jackets',
  'ethnic-wear': 'Ethnic Wear',
  'shorts': 'Shorts',
  'accessories': 'Accessories',
  'footwear': 'Footwear',
}

export const SAREE_TYPE_LABELS = MENS_CATEGORY_LABELS

export const OCCASION_LABELS = {
  casual: 'Casual & Everyday',
  office: 'Formal & Office',
  party: 'Evening & Party',
  festive: 'Festive & Ethnic',
  wedding: 'Wedding & Occasion',
}
