import { useState } from 'react';
import { AppBar, Menu, MenuItem } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../state/ShopContext.jsx';

const links = [
  { to: '/', text: 'Главная' },
  { to: '/catalog', text: 'Каталог' },
  { to: '/catalog/1', text: 'Товар' },
  { to: '/order', text: 'Заявка' },
];

const moreLinks = [
  { to: '/catalog', text: 'Все товары' },
  { to: '/order', text: 'Оформить заявку' },
  { to: '/#popular', text: 'Популярное' },
  { to: '/contacts', text: 'Контакты' },
];

export default function Header({ isHome }) {
  const { cartCount, favorites } = useShop();
  const [expanded, setExpanded] = useState(false);
  const [moreAnchor, setMoreAnchor] = useState(null);
  const moreOpen = Boolean(moreAnchor);

  function closeNavigation() {
    setExpanded(false);
    setMoreAnchor(null);
  }

  return (
    <header>
      {isHome && (
        <div className="bg-primary text-white py-4">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-12 col-md-8">
                <h1 className="h3 mb-1">Bootstrap Shop</h1>
                <p className="mb-0 opacity-75">Учебный интернет-магазин на Bootstrap</p>
              </div>
              <div className="col-12 col-md-4 mt-3 mt-md-0 text-md-end">
                <span className="badge bg-light text-primary">КР №5</span>
              </div>
            </div>
          </div>
        </div>
      )}
      <AppBar
        component="nav"
        position="static"
        elevation={0}
        className="navbar navbar-expand-lg bg-dark"
        data-bs-theme="dark"
        aria-label="Основное меню"
      >
        <div className="container">
          <Link className="navbar-brand" to="/" onClick={closeNavigation}>Bootstrap Shop</Link>
          <button
            type="button" className="navbar-toggler" aria-label="Переключить навигацию"
            aria-controls="shop-navbar" aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div id="shop-navbar" className={expanded ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
            <ul className="navbar-nav ms-auto">
              {links.map(({ to, text }) => (
                <li className="nav-item" key={to}>
                  <NavLink className="nav-link" end to={to} onClick={closeNavigation}>{text}</NavLink>
                </li>
              ))}
              <li className="nav-item">
                <button
                  type="button" className="nav-link dropdown-toggle" id="shop-more"
                  aria-haspopup="menu" aria-expanded={moreOpen}
                  aria-controls={moreOpen ? 'shop-more-menu' : undefined}
                  onClick={(event) => setMoreAnchor(event.currentTarget)}
                >
                  Дополнительно
                </button>
                <Menu
                  anchorEl={moreAnchor} open={moreOpen} onClose={() => setMoreAnchor(null)}
                  slotProps={{ list: { id: 'shop-more-menu', 'aria-labelledby': 'shop-more' } }}
                >
                  {moreLinks.map(({ to, text }) => (
                    <MenuItem component={Link} to={to} key={to} onClick={closeNavigation}>{text}</MenuItem>
                  ))}
                </Menu>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link" to="/favorites" onClick={closeNavigation}
                  aria-label={`Избранное, позиций: ${favorites.length}`}
                >
                  Избранное {favorites.length > 0 && <span className="badge text-bg-primary">{favorites.length}</span>}
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  className="nav-link" to="/cart" onClick={closeNavigation}
                  aria-label={`Корзина, товаров: ${cartCount}`}
                >
                  Корзина {cartCount > 0 && <span className="badge text-bg-primary">{cartCount}</span>}
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </AppBar>
    </header>
  );
}
