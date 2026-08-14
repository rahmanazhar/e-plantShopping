/**
 * One place that decides how money is rendered, so a price on a product card
 * and the same price on the cart page can never be formatted differently.
 */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)

/** "1 plant" / "3 plants" — avoids the awkward "1 plants". */
export const pluralisePlants = (count) => `${count} ${count === 1 ? 'plant' : 'plants'}`
