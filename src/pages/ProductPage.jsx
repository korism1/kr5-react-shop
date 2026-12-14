import { Button } from '@mui/material';
import SearchOffRounded from '@mui/icons-material/SearchOffRounded';
import StarRounded from '@mui/icons-material/StarRounded';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs, EmptyState, LoadingState, LoadError } from '../components/PageContent.jsx';
import { AddToCartButton, FavoriteButton } from '../components/ProductActions.jsx';
import { ProductAvailability, ProductPrice } from '../components/ProductCard.jsx';
import { useProduct } from '../hooks/useRequest.js';
import { assetUrl, categories, featuredModels } from '../utils/productUtils.js';

function ProductDetails({ product }) {
  const category = categories[product.category] ?? product.category;
  const configuration = product.title.split(' — ')[1];
  const rating = product.rating.toLocaleString('ru-RU');

  return (
    <article>
      <div className="detail-grid">
        <div className="detail-image card shadow-sm">
          <img src={assetUrl(product.image)} alt={product.title} />
          <FavoriteButton product={product} />
        </div>
        <div className="detail-copy">
          <div className="d-flex align-items-center gap-2 mb-3">
            <ProductAvailability available={product.isAvailable} />
            <span className="rating"><StarRounded fontSize="small" />{rating} из 5</span>
          </div>
          <h1 className="h2">{product.title}</h1>
          <p className="lead text-body-secondary">{product.description}</p>
          <ProductPrice product={product} />
          <nav className="d-flex flex-wrap gap-2 my-3" aria-label="Выбор модели">
            {featuredModels.map((model) => (
              <Button
                component={Link} to={`/catalog/${model.id}`} key={model.id}
                variant={model.category === product.category ? 'contained' : 'outlined'}
                aria-current={model.id === product.id ? 'page' : undefined}
              >
                {model.name}
              </Button>
            ))}
          </nav>
          <div className="d-flex flex-wrap gap-2">
            {product.isAvailable && (
              <>
                <AddToCartButton product={product} />
                <Button component={Link} to={`/order?product=${product.id}`} variant="outlined">Оформить заявку</Button>
              </>
            )}
            <Button component={Link} to="/catalog" variant="outlined" color="secondary">Назад в каталог</Button>
          </div>
        </div>
      </div>
      <section className="mt-5" aria-labelledby="product-specifications">
        <h2 className="h4 mb-3" id="product-specifications">Характеристики</h2>
        <div className="table-responsive">
          <table className="table table-striped table-bordered align-middle">
            <tbody>
              <tr><th scope="row">Категория</th><td>{category}</td></tr>
              {configuration && <tr><th scope="row">Комплектация</th><td>{configuration}</td></tr>}
              <tr><th scope="row">Рейтинг</th><td>{rating} из 5</td></tr>
              <tr><th scope="row">Наличие</th><td>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section className="mt-5" aria-labelledby="product-questions">
        <h2 className="h4 mb-3" id="product-questions">Частые вопросы</h2>
        <div className="accordion">
          <details className="accordion-item" open>
            <summary className="accordion-button">Можно ли оформить заявку без регистрации?</summary>
            <div className="accordion-body">Да. Для заявки достаточно заполнить контактные данные.</div>
          </details>
          <details className="accordion-item">
            <summary className="accordion-button">Где ввести промокод?</summary>
            <div className="accordion-body">Промокод применяется в корзине до оформления заявки.</div>
          </details>
        </div>
      </section>
    </article>
  );
}

export default function ProductPage() {
  const { productId } = useParams();
  const { data: product, isLoading, error, retry } = useProduct(productId);
  return (
    <div className="container standard-page">
      <Breadcrumbs items={[{ text: 'Каталог', to: '/catalog' }, { text: product?.title ?? 'Товар' }]} />
      {isLoading && <LoadingState detail count={2} />}
      {error && <LoadError onRetry={retry} />}
      {product === null && (
        <EmptyState
          icon={<SearchOffRounded />}
          title="Товар не найден"
          description="Проверьте ссылку или выберите другую модель в каталоге."
        />
      )}
      {product && <ProductDetails key={product.id} product={product} />}
    </div>
  );
}
