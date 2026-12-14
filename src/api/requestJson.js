import { assetUrl } from '../utils/productUtils.js';

export async function requestJson(path, signal) {
  const response = await fetch(assetUrl(path), { signal, cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`Ошибка загрузки (HTTP ${response.status}).`);
  }
  return response.json();
}

export function waitForMock(milliseconds, signal) {
  signal?.throwIfAborted();

  return new Promise((resolve, reject) => {
    function abort() {
      clearTimeout(timer);
      reject(signal.reason);
    }

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, milliseconds);
    signal?.addEventListener('abort', abort, { once: true });
  });
}
