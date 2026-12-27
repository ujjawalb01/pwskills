import { state } from './state.js';

export function searchProducts(word) {
  const search = word.trim().toLowerCase();

  return state.products.filter((product) => {
    const title = product.title.toLowerCase();

    return title.includes(search);
  });
}