import { request } from './api.js';
import { state } from './state.js';

export async function readProducts() {
  state.products = await request('?limit=5');
}