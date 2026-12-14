import { Button, IconButton, Tooltip } from '@mui/material';
import FavoriteRounded from '@mui/icons-material/FavoriteRounded';
import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import { useShop } from '../state/ShopContext.jsx';
import { MAX_QUANTITY } from '../utils/cart.js';

export function FavoriteButton({ product }) {
  const { favorites, toggleFavorite } = useShop();
  const selected = favorites.includes(product.id);
  const label = selected ? 'Убрать из избранного' : 'В избранное';
  return (
    <Tooltip title={label}>
      <IconButton
        className="favorite-button"
        color={selected ? 'primary' : 'default'}
        aria-label={`${label}: ${product.title}`}
        aria-pressed={selected}
        onClick={() => toggleFavorite(product.id)}
      >
        {selected ? <FavoriteRounded /> : <FavoriteBorderRounded />}
      </IconButton>
    </Tooltip>
  );
}

export function AddToCartButton({ product, compact = false }) {
  const { cart, addProduct } = useShop();
  const quantity = cart.find(({ id }) => id === product.id)?.quantity ?? 0;
  const maxed = quantity >= MAX_QUANTITY;
  const label = maxed ? 'Максимум в корзине' : 'В корзину';
  const button = (
    <Button
      className={compact ? 'card-add' : 'detail-add'}
      variant={compact ? 'outlined' : 'contained'}
      aria-label={`${label}: ${product.title}`}
      startIcon={compact ? undefined : <ShoppingBagOutlined />}
      disabled={!product.isAvailable || maxed}
      onClick={() => addProduct(product)}
    >
      В корзину
      {quantity > 0 && <span className="button-count" aria-label={`В корзине: ${quantity}`}>{quantity}</span>}
    </Button>
  );
  return compact ? <Tooltip title={product.isAvailable ? label : 'Нет в наличии'}><span>{button}</span></Tooltip> : button;
}
