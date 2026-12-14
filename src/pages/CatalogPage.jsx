import { useState } from 'react';
import { Button } from '@mui/material';
import { Link, useSearchParams } from 'react-router-dom';
import CatalogControls from '../components/CatalogControls.jsx';
import { LoadingState, LoadError } from '../components/PageContent.jsx';
import ProductList from '../components/ProductList.jsx';
import { useProducts } from '../hooks/useRequest.js';
import { categories, getVisibleProducts } from '../utils/productUtils.js';

const defaultFilters = { query: '', sort: 'default', availableOnly: false };

export default function CatalogPage() {
  const [params, setParams] = useSearchParams();
  const requestedCategory = params.get('category');
  const category = Object.hasOwn(categories, requestedCategory) ? requestedCategory : '';
  const [controls, setControls] = useState(defaultFilters);
  const filters = { ...controls, category };
  const { data: products, isLoading, error, retry } = useProducts();
  const visible = getVisibleProducts(products ?? [], filters);
  const hasFilters = Boolean(filters.query || filters.category || filters.availableOnly || filters.sort !== 'default');

  function changeFilter(name, value) {
    if (name === 'category') {
      setParams(value ? { category: value } : {}, { replace: true });
    } else {
      setControls((current) => ({ ...current, [name]: value }));
    }
  }

  function resetFilters() {
    setControls(defaultFilters);
    setParams({}, { replace: true });
  }

  return (
    <div className="container standard-page">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h1 className="h2 mb-0">Каталог товаров</h1>
        <Button component={Link} to="/order" variant="outlined">Оставить заявку</Button>
      </div>
      <CatalogControls
        filters={filters}
        onChange={changeFilter}
        onReset={resetFilters}
        hasFilters={hasFilters}
      />
      {isLoading && <LoadingState />}
      {error && <LoadError onRetry={retry} />}
      {products && (
        <>
          <p className="result-count" role="status">Найдено: {visible.length} из {products.length}</p>
          <ProductList products={visible} emptyMessage="Товары не найдены. Измените запрос или сбросьте фильтры." />
        </>
      )}
    </div>
  );
}
