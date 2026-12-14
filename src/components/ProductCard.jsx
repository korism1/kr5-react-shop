import { Button, Card } from '@mui/material';
import StarRounded from '@mui/icons-material/StarRounded';
import { Link } from 'react-router-dom';
import { assetUrl, formatPrice, productPrice } from '../utils/productUtils.js';
import { AddToCartButton, FavoriteButton } from './ProductActions.jsx';

export function ProductPrice({ product }) {
  return (
    <div className="product-prices">
      <strong>{formatPrice(productPrice(product))}</strong>
      {product.discountPercent > 0 && <del>{formatPrice(product.price * 100)}</del>}
    </div>
  );
}

export function ProductAvailability({ available }) {
  return (
    <span className={available ? 'badge text-bg-success' : 'badge text-bg-secondary'}>
      {available ? 'В наличии' : 'Нет в наличии'}
    </span>
  );
}

export default function ProductCard({ product }) {
  const href = `/catalog/${product.id}`;
  return (
    <Card component="article" className="card product-card h-100 shadow-sm">
      <div className="product-media">
        <Link to={href} tabIndex={-1} aria-hidden="true">
          <img className="card-img-top" src={assetUrl(product.image)} alt="" loading="lazy" />
        </Link>
        {product.discountPercent > 0 && (
          <span className="discount-label badge text-bg-warning">−{product.discountPercent}%</span>
        )}
        <FavoriteButton product={product} />
      </div>
      <div className="card-body d-flex flex-column">
        <h3 className="h5 card-title">{product.title}</h3>
        <p className="card-text text-body-secondary">{product.description}</p>
        <div className="d-flex align-items-center gap-2 mb-2">
          <ProductAvailability available={product.isAvailable} />
          <span className="rating"><StarRounded fontSize="small" />{product.rating.toLocaleString('ru-RU')}</span>
        </div>
        <div className="mt-auto">
          <ProductPrice product={product} />
          <div className="d-flex flex-wrap gap-2 mt-3">
            <Button component={Link} to={href} variant="contained">Подробнее</Button>
            <AddToCartButton product={product} compact />
          </div>
        </div>
      </div>
    </Card>
  );
}
