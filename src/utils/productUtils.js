export const categories = {
  macos: 'Ноутбуки macOS',
  ultrabooks: 'Ультрабуки Windows',
  'large-screen': 'Ноутбуки 16″',
};

export const featuredModels = [
  { id: 1, category: 'macos', name: 'MacBook Air M3' },
  { id: 2, category: 'ultrabooks', name: 'ASUS Zenbook 14' },
  { id: 3, category: 'large-screen', name: 'HONOR MagicBook X16' },
];

const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  trailingZeroDisplay: 'stripIfInteger',
});
const collator = new Intl.Collator('ru');

export function formatPrice(kopecks) {
  return rubles.format(kopecks / 100);
}

export function productPrice(product) {
  return Math.round(product.price * (100 - product.discountPercent));
}

export function getVisibleProducts(products, { query, category, sort, availableOnly }) {
  const search = query.trim().toLocaleLowerCase('ru');
  const visible = products.filter((product) =>
    (!category || product.category === category)
    && (!availableOnly || product.isAvailable)
    && product.title.toLocaleLowerCase('ru').includes(search),
  );

  if (sort === 'price-asc') visible.sort((a, b) => productPrice(a) - productPrice(b));
  if (sort === 'price-desc') visible.sort((a, b) => productPrice(b) - productPrice(a));
  if (sort === 'title') visible.sort((a, b) => collator.compare(a.title, b.title));

  return visible;
}

export function assetUrl(path) {
  return import.meta.env.BASE_URL + path;
}
