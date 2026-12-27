import { request } from './api.js';
import { state } from './state.js';

export async function deleteProduct(id) {
  await request(`/${id}`, 'DELETE');

  state.products = state.products.filter((item) => item.id !== id);
}