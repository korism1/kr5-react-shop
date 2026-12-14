import { useState } from 'react';
import { Alert, Button, IconButton, TextField } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import DeleteOutlineRounded from '@mui/icons-material/DeleteOutlineRounded';
import RemoveRounded from '@mui/icons-material/RemoveRounded';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import { Link } from 'react-router-dom';
import OrderSummary from '../components/OrderSummary.jsx';
import { Breadcrumbs, EmptyState, LoadingState, LoadError, PageTitle } from '../components/PageContent.jsx';
import { useProducts } from '../hooks/useRequest.js';
import { useShop } from '../state/ShopContext.jsx';
import { getCartLines, getCartQuote, MAX_QUANTITY, PROMO } from '../utils/cart.js';
import { assetUrl, formatPrice, productPrice } from '../utils/productUtils.js';

function CartLine({ line, onQuantity }) {
  const { id, quantity, product } = line;
  const title = product?.title ?? `Товар №${id}`;
  return (
    <article className="cart-line">
      <div className="cart-picture">
        {product && <img src={assetUrl(product.image)} alt="" />}
      </div>
      <div className="cart-product">
        <h2>{product ? <Link to={`/catalog/${id}`}>{title}</Link> : title}</h2>
        {product?.isAvailable
          ? <p>{formatPrice(productPrice(product))} за шт.</p>
          : <p className="cart-unavailable">Товар недоступен</p>}
      </div>
      <div className="quantity-control" role="group" aria-label={`Количество: ${title}`}>
        <IconButton
          size="small" aria-label={`Уменьшить количество: ${title}`}
          disabled={quantity <= 1} onClick={() => onQuantity(id, quantity - 1)}
        >
          <RemoveRounded fontSize="small" />
        </IconButton>
        <span aria-live="polite">{quantity}</span>
        <IconButton
          size="small" aria-label={`Увеличить количество: ${title}`}
          disabled={!product?.isAvailable || quantity >= MAX_QUANTITY}
          onClick={() => onQuantity(id, quantity + 1)}
        >
          <AddRounded fontSize="small" />
        </IconButton>
      </div>
      <strong className="cart-line-price">{product?.isAvailable ? formatPrice(productPrice(product) * quantity) : '—'}</strong>
      <IconButton size="small" aria-label={`Удалить: ${title}`} onClick={() => onQuantity(id, 0)}>
        <DeleteOutlineRounded fontSize="small" />
      </IconButton>
    </article>
  );
}

function PromoForm({ promo, onApply }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  function apply(event) {
    event.preventDefault();
    const code = input.trim().toUpperCase();
    if (code !== PROMO.code) {
      setError(code ? 'Промокод не найден.' : 'Введите промокод.');
      return;
    }
    onApply(code);
    setInput('');
    setError('');
  }

  if (promo) {
    return (
      <Alert severity="success" action={<Button size="small" onClick={() => onApply('')}>Убрать</Button>}>
        {promo} применён
      </Alert>
    );
  }

  return (
    <form className="promo-form" onSubmit={apply} noValidate>
      <TextField
        label="Промокод" value={input} error={Boolean(error)} helperText={error}
        onChange={(event) => {
          setInput(event.target.value);
          setError('');
        }}
      />
      <Button type="submit" variant="outlined">Применить</Button>
    </form>
  );
}

export default function CartPage() {
  const { cart, cartCount, promo, setQuantity, setPromo } = useShop();
  const { data: products, isLoading, error, retry } = useProducts(cart.length > 0);
  const lines = products ? getCartLines(cart, products) : [];
  const available = lines.filter(({ product }) => product?.isAvailable);
  const hasUnavailable = available.length !== lines.length;

  return (
    <div className="container standard-page">
      <Breadcrumbs items={[{ text: 'Корзина' }]} />
      <PageTitle title="Корзина">{cartCount > 0 ? `Товаров: ${cartCount}` : undefined}</PageTitle>
      {!cart.length && (
        <EmptyState
          icon={<ShoppingBagOutlined />}
          title="Корзина пуста"
          description="Добавьте ноутбук из каталога, чтобы оформить заявку."
        />
      )}
      {isLoading && <LoadingState detail count={2} />}
      {error && cart.length > 0 && <LoadError onRetry={retry} />}
      {lines.length > 0 && (
        <div className="checkout-grid">
          <div className="cart-lines">
            {hasUnavailable && <Alert severity="warning">Удалите недоступные товары перед оформлением.</Alert>}
            {lines.map((line) => <CartLine key={line.id} line={line} onQuantity={setQuantity} />)}
          </div>
          <OrderSummary quote={getCartQuote(available, promo)}>
            <PromoForm promo={promo} onApply={setPromo} />
            <Button
              component={Link} to="/order?source=cart" variant="contained" fullWidth
              endIcon={<ArrowForwardRounded />} disabled={hasUnavailable}
            >
              Перейти к оформлению
            </Button>
          </OrderSummary>
        </div>
      )}
    </div>
  );
}
