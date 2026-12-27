import { request } from './api.js';
import { state } from './state.js';

export async function createProduct(title, price) {
  const newProduct = { title, price };

  await request('', 'POST', newProduct);

  state.products.push({
    id: Date.now(),
    ...newProduct
  });
}