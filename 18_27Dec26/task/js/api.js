const BASE_URL = 'https://fakestoreapi.com/products';

// One helper for every request
export async function request(path = '', method = 'GET', body) {
  const options = { method };

  if (body) {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(body);
  }

  const response = await fetch(BASE_URL + path, options);
  if (!response.ok) throw new Error('Request failed');

  return response.json();
}