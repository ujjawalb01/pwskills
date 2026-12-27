import { request } from './api.js';
import { state } from './state.js';

export async function updatePrice(id, price) {
  await request(`/${id}`, 'PATCH', { price });

  const product = state.products.find((item) => item.id === id);

  product.price = price;
}