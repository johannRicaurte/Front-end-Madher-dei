const baseProduct = {
  name: 'AIRFLEX 2 MG 20 TABLETAS',
  subtitle: 'AIRFLEX 2 MG 20 TABLETAS',
  price: 12000,
}

export const recommendedProducts = [
  { id: 'rec-1', ...baseProduct },
  { id: 'rec-2', ...baseProduct },
  { id: 'rec-3', ...baseProduct },
  { id: 'rec-4', ...baseProduct, tag: 'Síntomas de la gripe' },
  { id: 'rec-5', ...baseProduct },
  { id: 'rec-6', ...baseProduct },
]

export const discountProducts = Array.from({ length: 6 }, (_, index) => ({
  id: `disc-${index + 1}`,
  ...baseProduct,
  discount: 80,
}))
