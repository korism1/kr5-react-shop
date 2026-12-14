import { Alert } from '@mui/material';
import ProductCard from './ProductCard.jsx';

export default function ProductList({ products, emptyMessage = 'Товары не найдены.' }) {
  if (!products.length) return <Alert severity="info" role="status">{emptyMessage}</Alert>;
  return (
    <div className="product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}
