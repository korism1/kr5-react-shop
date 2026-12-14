import { requestJson, waitForMock } from './requestJson.js';

function isProduct(product) {
  return product
    && Number.isSafeInteger(product.id)
    && product.id > 0
    && Number.isFinite(product.price)
    && product.price > 0
    && Number.isFinite(product.discountPercent)
    && product.discountPercent >= 0
    && product.discountPercent <= 100
    && Number.isFinite(product.rating)
    && product.rating >= 0
    && product.rating <= 5
    && typeof product.isAvailable === 'boolean'
    && ['title', 'image', 'category', 'description'].every((key) =>
      typeof product[key] === 'string' && product[key].trim(),
    );
}

export async function getProducts({ signal } = {}) {
  const [products] = await Promise.all([
    requestJson('products.json', signal),
    waitForMock(280, signal),
  ]);
  if (!Array.isArray(products) || !products.every(isProduct)
    || new Set(products.map(({ id }) => id)).size !== products.length) {
    throw new Error('В источнике данных обнаружены некорректные товары.');
  }
  return products;
}

export async function getProductById(productId, options) {
  const id = Number(productId);
  if (!/^\d+$/.test(String(productId)) || !Number.isSafeInteger(id) || id < 1) return null;

  const products = await getProducts(options);
  return products.find((product) => product.id === id) ?? null;
}
