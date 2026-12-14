import FavoriteBorderRounded from '@mui/icons-material/FavoriteBorderRounded';
import { Breadcrumbs, EmptyState, LoadingState, LoadError, PageTitle } from '../components/PageContent.jsx';
import ProductList from '../components/ProductList.jsx';
import { useProducts } from '../hooks/useRequest.js';
import { useShop } from '../state/ShopContext.jsx';

export default function FavoritesPage() {
  const { favorites } = useShop();
  const { data: products, isLoading, error, retry } = useProducts(favorites.length > 0);
  const selected = products?.filter((product) => favorites.includes(product.id));
  const isEmpty = !favorites.length || selected?.length === 0;

  return (
    <div className="container standard-page">
      <Breadcrumbs items={[{ text: 'Избранное' }]} />
      <PageTitle title="Избранное" />
      {isEmpty && (
        <EmptyState
          icon={<FavoriteBorderRounded />}
          title="Список пока пуст"
          description="Нажмите на сердечко рядом с моделью, чтобы сохранить её здесь."
        />
      )}
      {isLoading && <LoadingState />}
      {error && !isEmpty && <LoadError onRetry={retry} />}
      {selected?.length > 0 && <ProductList products={selected} />}
    </div>
  );
}
