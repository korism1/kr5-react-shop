import { lazy, Suspense, useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import { LoadingState } from './components/PageContent.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import HomePage from './pages/HomePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import ProductPage from './pages/ProductPage.jsx';

const CartPage = lazy(() => import('./pages/CartPage.jsx'));
const CatalogPage = lazy(() => import('./pages/CatalogPage.jsx'));
const OrderPage = lazy(() => import('./pages/OrderPage.jsx'));

export default function App() {
  const { pathname, hash } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#content">Перейти к содержанию</a>
      <Header isHome={isHome} />
      <main id="content" className={isHome ? 'site-main bg-white' : 'site-main'} tabIndex={-1}>
        <Suspense fallback={<div className="container standard-page"><LoadingState /></div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/catalog/:productId" element={<ProductPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/contacts" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="bg-dark text-white py-4">
        <div className="container">
          <div className="row align-items-center g-3">
            <p className="col-12 col-md-6 mb-0">© 2026 Bootstrap Shop. Учебный проект.</p>
            <div className="col-12 col-md-6 text-md-end">
              <Link className="text-white text-decoration-none me-3" to="/catalog">Каталог</Link>
              <Link className="text-white text-decoration-none" to="/order">Заявка</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
