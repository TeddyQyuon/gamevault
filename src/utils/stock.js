export function variantInStock(variant) {
  return variant?.inStock !== undefined ? Boolean(variant.inStock) : Number(variant?.stock) > 0
}

// Match the offer on the card, in search, and in price filters.
export function displayOffer(product) {
  const available = product.variants.filter(variantInStock)
  const choices = available.length ? available : product.variants
  return choices.reduce((best, option) => !best || option.priceCents < best.priceCents ? option : best, null)
}

export function variantQuantityLimit(variant) {
  if (!variantInStock(variant)) return 0
  return variant.stockMode === 'on_demand' || variant.stock === 999 ? 5 : Math.min(5, Number(variant.stock))
}
