import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi.js';

function loadProduct({ signal, resource }) {
  return getProductById(resource, { signal });
}

function useRequest(load, resource, enabled) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!enabled) return;
    const controller = new AbortController();
    const { signal } = controller;

    load({ signal, resource }).then(
      (data) => {
        if (!signal.aborted) setResult({ attempt, resource, data });
      },
      (error) => {
        if (!signal.aborted && error.name !== 'AbortError') {
          setResult({ attempt, resource, error });
        }
      },
    );

    return () => controller.abort();
  }, [attempt, enabled, load, resource]);

  const current = result?.resource === resource && result?.attempt === attempt ? result : null;
  return {
    data: current?.data,
    error: current?.error,
    isLoading: enabled && !current,
    retry: () => setAttempt((value) => value + 1),
  };
}

export function useProducts(enabled = true) {
  return useRequest(getProducts, undefined, enabled);
}

export function useProduct(id) {
  return useRequest(loadProduct, id, true);
}
