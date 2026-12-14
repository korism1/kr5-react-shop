import { Alert, Button, Skeleton } from '@mui/material';
import { Link } from 'react-router-dom';

export function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Хлебные крошки">
      <Link to="/">Главная</Link>
      {items.map(({ text, to }) => (
        <span key={text}>
          <span className="breadcrumb-divider" aria-hidden="true">/</span>
          {to ? <Link to={to}>{text}</Link> : <span aria-current="page">{text}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageTitle({ title, children }) {
  return (
    <div className="page-title">
      <h1 className="h2 mb-0">{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

export function LoadError({ onRetry }) {
  return (
    <Alert severity="error" className="load-error">
      <strong>Не удалось загрузить товары.</strong>
      <p>Проверьте подключение и попробуйте ещё раз.</p>
      <Button color="error" variant="outlined" size="small" onClick={onRetry}>Повторить загрузку</Button>
    </Alert>
  );
}

export function LoadingState({ count = 3, detail = false }) {
  return (
    <div className={detail ? 'detail-grid' : 'product-grid'} role="status">
      <span className="visually-hidden">Загрузка товаров…</span>
      {Array.from({ length: count }, (_, index) => (
        <div className="product-skeleton" key={index} aria-hidden="true">
          <Skeleton variant="rounded" width="100%" height={detail ? 230 : 168} />
          <Skeleton width="74%" height={30} />
          <Skeleton width="44%" height={24} />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon, title, description, to = '/catalog', action = 'Перейти в каталог' }) {
  return (
    <section className="empty-panel">
      {icon && <div className="empty-icon">{icon}</div>}
      <h2>{title}</h2>
      <p>{description}</p>
      <Button component={Link} to={to} variant="contained">{action}</Button>
    </section>
  );
}
