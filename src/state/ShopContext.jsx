import { createContext, useContext, useEffect, useState } from 'react';
import { MAX_QUANTITY, PROMO } from '../utils/cart.js';
import { readStorage, writeStorage } from '../utils/storage.js';

const ShopContext = createContext(null);
const STORAGE_KEY = 'kontur-shop:v1';
const validId = (id) => Number.isSafeInteger(id) && id > 0;

function readShop() {
  const saved = readStorage(STORAGE_KEY, {});
  const cart = new Map();
  if (Array.isArray(saved.cart)) {
    for (const item of saved.cart) {
      if (validId(item?.id) && Number.isInteger(item.quantity) && item.quantity > 0) {
        cart.set(item.id, Math.min(MAX_QUANTITY, item.quantity));
      }
    }
  }

  return {
    cart: Array.from(cart, ([id, quantity]) => ({ id, quantity })),
    favorites: Array.isArray(saved.favorites) ? [...new Set(saved.favorites.filter(validId))] : [],
    promo: cart.size && saved.promo === PROMO.code ? PROMO.code : '',
  };
}

export function ShopProvider({ children }) {
  const [shop, setShop] = useState(readShop);

  useEffect(() => {
    writeStorage(STORAGE_KEY, shop);
  }, [shop]);

  function addProduct(product) {
    if (!product.isAvailable) return;

    setShop((current) => {
      const line = current.cart.find(({ id }) => id === product.id);
      if (line?.quantity >= MAX_QUANTITY) return current;

      const cart = line
        ? current.cart.map((item) => item === line ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current.cart, { id: product.id, quantity: 1 }];

      return { ...current, cart };
    });
  }

  function setQuantity(id, quantity) {
    setShop((current) => {
      const cart = quantity < 1
        ? current.cart.filter((item) => item.id !== id)
        : current.cart.map((item) => item.id === id
          ? { ...item, quantity: Math.min(MAX_QUANTITY, quantity) }
          : item);
      return { ...current, cart, promo: cart.length ? current.promo : '' };
    });
  }

  function completeCheckout(lines) {
    const purchased = new Map(lines.map(({ product, quantity }) => [product.id, quantity]));
    setShop((current) => {
      const cart = current.cart
        .map((item) => ({ ...item, quantity: item.quantity - (purchased.get(item.id) ?? 0) }))
        .filter(({ quantity }) => quantity > 0);
      return { ...current, cart, promo: '' };
    });
  }

  function toggleFavorite(id) {
    setShop((current) => ({
      ...current,
      favorites: current.favorites.includes(id)
        ? current.favorites.filter((favorite) => favorite !== id)
        : [...current.favorites, id],
    }));
  }

  function setPromo(code) {
    setShop((current) => ({ ...current, promo: current.cart.length ? code : '' }));
  }

  const cartCount = shop.cart.reduce((count, item) => count + item.quantity, 0);
  return (
    <ShopContext.Provider value={{
      ...shop, cartCount, addProduct, setQuantity, completeCheckout, toggleFavorite, setPromo,
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}
