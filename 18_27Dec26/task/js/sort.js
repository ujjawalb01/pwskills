import { state } from './state.js';

export function sortByPrice() {
  const copy = [...state.products];

  copy.sort((a, b) => {
    return a.price - b.price;
  });

  return copy;
}