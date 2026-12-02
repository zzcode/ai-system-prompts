// One unit per attributed order. The sales denominator is the entered selling price after discount.
export function estimatePromotion(product, discount, ads) {
  const revenue = product.price - discount;
  const breakEven = revenue * (1 - product.rate / 100) - product.cost - product.ship -
    product.other - (discount > 0 ? product.promo : 0);
  const acos = revenue > 0 && breakEven >= 0 ? 100 * (breakEven / revenue) : null;
  const conversion = product.conversion;
  const cpc = breakEven >= 0 && Number.isFinite(conversion) && conversion >= 0 && conversion <= 100
    ? breakEven * (conversion / 100) : null;
  // A bid placed in whole cents must stay at or below the theoretical ceiling.
  const maxBid = cpc === null ? null : Math.floor(cpc * 100 + 4 * Number.EPSILON * cpc * 100) / 100;
  return {net: breakEven - ads, breakEven, cap: breakEven - product.target, ads, revenue, acos, cpc: maxBid};
}
