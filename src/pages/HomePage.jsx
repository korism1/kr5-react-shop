import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { LoadingState, LoadError } from '../components/PageContent.jsx';
import ProductList from '../components/ProductList.jsx';
import { useProducts } from '../hooks/useRequest.js';
import { categories, featuredModels } from '../utils/productUtils.js';

const featuredIds = new Set(featuredModels.map(({ id }) => id));

export default function HomePage() {
  const { data: products, isLoading, error, retry } = useProducts();
  const featured = products?.filter((product) => featuredIds.has(product.id));

  return (
    <div className="container">
      <section className="my-5">
        <div className="row">
          <div className="col-12 col-lg-6">
            <h2 className="display-5 fw-bold">Учебный каталог товаров на Bootstrap</h2>
            <p className="lead text-body-secondary">
              Ноутбуки Apple, ASUS и HONOR. Выберите модель и комплектацию, чтобы оформить заявку.
            </p>
            <Button component={Link} to="/catalog" variant="contained" size="large">
              Перейти в каталог
            </Button>
          </div>
        </div>
      </section>

      <section className="my-5" aria-labelledby="categories-heading">
        <h2 id="categories-heading" className="text-center mb-4">Категории товаров</h2>
        <div className="row g-4">
          {featuredModels.map(({ category, name }) => (
            <div className="col-12 col-md-4" key={category}>
              <Link to={`/catalog?category=${category}`} className="category-card d-block p-4 border rounded h-100">
                <h3 className="h5">{categories[category]}</h3>
                <p className="text-body-secondary mb-0">{name}</p>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="my-5" id="popular" aria-labelledby="featured-heading">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
          <h2 id="featured-heading" className="mb-0">Популярные товары</h2>
          <Button component={Link} to="/catalog" variant="outlined">Все товары</Button>
        </div>
        {isLoading && <LoadingState />}
        {error && <LoadError onRetry={retry} />}
        {featured && <ProductList products={featured} />}
      </section>
    </div>
  );
}
