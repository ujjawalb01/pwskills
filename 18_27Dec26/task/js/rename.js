import { request } from './api.js';
import { state } from './state.js';

export async function renameProduct(id, title) {
  await request(`/${id}`, 'PATCH', { title });

  const product = state.products.find((item) => item.id === id);

  product.title = title;
}