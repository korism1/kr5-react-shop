import { requestJson, waitForMock } from './requestJson.js';

export async function submitOrder(order, { signal } = {}) {
  // The fixture stands in for a future POST request. Contact details stay in the browser.
  const [response] = await Promise.all([
    requestJson('order-response.json', signal),
    waitForMock(680, signal),
  ]);
  if (response?.accepted !== true) throw new Error('Заявка не принята.');

  const [id] = crypto.getRandomValues(new Uint32Array(1));
  return { number: `KT-${id.toString(16).padStart(8, '0').toUpperCase()}`, total: order.total };
}
