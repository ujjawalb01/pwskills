import { state } from './state.js';
import { showProducts, showMessage } from './ui.js';
import { readProducts } from './read.js';
import { createProduct } from './create.js';
import { updatePrice } from './update.js';
import { deleteProduct } from './delete.js';

// Run one operation, then redraw the page
async function run(operation, successText) {
  try {
    await operation();
    showProducts(state.products);
    showMessage(successText);
  } catch (error) {
    showMessage(error.message);
  }
}

// READ when the page opens
run(readProducts, '');

// CREATE when the form is submitted
const form = document.querySelector('#add-form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const title = document.querySelector('#title').value;
  const price = Number(document.querySelector('#price').value);

  run(() => createProduct(title, price), 'Product added.');
  form.reset();
});

// UPDATE when "Edit price" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'edit') return;

  const price = Number(prompt('New price:'));
  if (!(price > 0)) return; // cancelled or not a valid price

  run(() => updatePrice(Number(id), price), 'Price updated.');
});

// DELETE when "Delete" is clicked
document.querySelector('#list').addEventListener('click', (event) => {
  const { action, id } = event.target.dataset;
  if (action !== 'delete') return;

  run(() => deleteProduct(Number(id)), 'Product deleted.');
});