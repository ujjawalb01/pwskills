// Everything that changes the page lives here
const list = document.querySelector('#list');
const message = document.querySelector('#message');

export function showMessage(text) {
  message.textContent = text;
}

function createButton(text, action, id) {
  const button = document.createElement('button');
  button.textContent = text;
  button.dataset.action = action; // which operation
  button.dataset.id = id;         // which product
  return button;
}

export function showProducts(products) {
  list.innerHTML = ''; // empty the list first

  products.forEach((product) => {
    const item = document.createElement('li');

    const text = document.createElement('span');
    text.textContent = `${product.title} - $${product.price}`;

    item.append(
      text,
      createButton('Edit price', 'edit', product.id),
      createButton('Delete', 'delete', product.id)
    );
    list.append(item);
  });
}