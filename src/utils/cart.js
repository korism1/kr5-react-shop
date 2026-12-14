import { productPrice } from './productUtils.js';

export const MAX_QUANTITY = 9;
export const PROMO = { code: 'KONTUR5', percent: 5 };
export const COURIER_PRICE = 69_000;

export function getCartLines(cart, products) {
  const byId = new Map(products.map((product) => [product.id, product]));
  return cart.map(({ id, quantity }) => ({ id, product: byId.get(id), quantity }));
}

export function getCartQuote(lines, promo) {
  const subtotal = lines.reduce((sum, { product, quantity }) => sum + product.price * 100 * quantity, 0);
  const saleTotal = lines.reduce((sum, { product, quantity }) => sum + productPrice(product) * quantity, 0);
  const promoDiscount = promo === PROMO.code ? Math.round(saleTotal * PROMO.percent / 100) : 0;

  return {
    subtotal,
    productDiscount: subtotal - saleTotal,
    promoDiscount,
    total: saleTotal - promoDiscount,
  };
}
