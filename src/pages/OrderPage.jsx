import { useState } from 'react';
import { Alert, Button } from '@mui/material';
import TaskAltRounded from '@mui/icons-material/TaskAltRounded';
import { Link, useSearchParams } from 'react-router-dom';
import OrderForm from '../components/OrderForm.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import { Breadcrumbs, EmptyState, LoadingState, LoadError, PageTitle } from '../components/PageContent.jsx';
import { useProducts } from '../hooks/useRequest.js';
import { useShop } from '../state/ShopContext.jsx';
import { COURIER_PRICE, getCartLines, getCartQuote } from '../utils/cart.js';
import { formatPrice } from '../utils/productUtils.js';

export default function OrderPage() {
  const [params] = useSearchParams();
  const productId = params.get('product');
  const fromCart = productId === null && params.get('source') === 'cart';
  return <Order key={productId === null ? (fromCart ? 'cart' : 'contact') : `product-${productId}`} productId={productId} fromCart={fromCart} />;
}

function Order({ productId, fromCart }) {
  const { cart, promo, completeCheckout } = useShop();
  const [delivery, setDelivery] = useState('pickup');
  const [receipt, setReceipt] = useState(null);
  const hasProduct = productId !== null;
  const { data: products, error, isLoading, retry } = useProducts(!receipt && (hasProduct || (fromCart && cart.length > 0)));
  const requested = hasProduct && /^\d+$/.test(productId) ? products?.find(({ id }) => id === Number(productId)) : null;
  const lines = fromCart
    ? getCartLines(cart, products ?? [])
    : requested ? [{ id: requested.id, product: requested, quantity: 1 }] : [];
  const isUnavailable = (hasProduct && !requested) || lines.some(({ product }) => !product?.isAvailable);
  const isEmptyCart = fromCart && !cart.length;
  const valid = !receipt && !isLoading && !error && !isUnavailable && !isEmptyCart;
  const appliedPromo = fromCart ? promo : '';
  const quote = valid ? getCartQuote(lines, appliedPromo) : null;

  function finish(data) {
    if (fromCart) completeCheckout(lines);
    setReceipt(data);
  }

  return (
    <div className="container standard-page">
      {fromCart && (
        <Breadcrumbs items={[{ text: 'Корзина', to: '/cart' }, { text: 'Оформление заявки' }]} />
      )}
      {!valid && <PageTitle title="Оформление заявки" />}
      {receipt && (
        <section className="empty-panel">
          <div className="empty-icon success-icon"><TaskAltRounded /></div>
          <Alert severity="success" role="status">Заявка {receipt.number} принята.</Alert>
          {receipt.total > 0 && <p>Сумма заявки {formatPrice(receipt.total)}.</p>}
          <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
        </section>
      )}
      {!receipt && isLoading && <LoadingState detail count={2} />}
      {!receipt && error && <LoadError onRetry={retry} />}
      {!receipt && !isLoading && !error && (isUnavailable || isEmptyCart) && (
        <EmptyState
          title={isEmptyCart ? 'Корзина пуста' : 'Товар недоступен'}
          description={isEmptyCart ? 'Добавьте товары, чтобы оформить заявку.' : 'Проверьте состав корзины или выберите другую модель.'}
          to={fromCart && !isEmptyCart ? '/cart' : '/catalog'}
          action={fromCart && !isEmptyCart ? 'Вернуться в корзину' : 'Перейти в каталог'}
        />
      )}
      {valid && (
        <div className={lines.length ? 'checkout-grid' : 'contact-form-layout'}>
          <OrderForm
            order={{ lines, promo: appliedPromo, quote }}
            onDeliveryChange={setDelivery}
            onSuccess={finish}
          />
          {lines.length > 0 && (
            <OrderSummary quote={quote} showShipping shipping={delivery === 'courier' ? COURIER_PRICE : 0}>
              <ul className="checkout-items">
                {lines.map(({ id, product, quantity }) => <li key={id}>{product.title} × {quantity}</li>)}
              </ul>
            </OrderSummary>
          )}
        </div>
      )}
    </div>
  );
}
