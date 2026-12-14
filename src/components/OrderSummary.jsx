import { formatPrice } from '../utils/productUtils.js';

export default function OrderSummary({ quote, shipping = 0, showShipping = false, children }) {
  const { subtotal, productDiscount, promoDiscount, total } = quote;
  return (
    <aside className="summary-panel" aria-label="Стоимость заказа">
      <h2>Итого по заказу</h2>
      <dl className="summary-lines">
        <div><dt>Товары</dt><dd>{formatPrice(subtotal)}</dd></div>
        {productDiscount > 0 && (
          <div className="summary-discount"><dt>Скидка на товары</dt><dd>−{formatPrice(productDiscount)}</dd></div>
        )}
        {promoDiscount > 0 && (
          <div className="summary-discount"><dt>Скидка по промокоду</dt><dd>−{formatPrice(promoDiscount)}</dd></div>
        )}
        {showShipping && <div><dt>Доставка</dt><dd>{shipping ? formatPrice(shipping) : 'Бесплатно'}</dd></div>}
        <div className="summary-total"><dt>К оплате</dt><dd>{formatPrice(total + shipping)}</dd></div>
      </dl>
      {children}
    </aside>
  );
}
