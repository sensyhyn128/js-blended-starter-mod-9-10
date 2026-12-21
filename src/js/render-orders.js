import { orders } from './storage.js';

const ordersList = document.querySelector('.js-orders');
console.log(orders);

export function renderOrders(orders) {
  // Створіть картки через map() і join('').
  // Додайте disabled кнопкам, якщо status !== 'new'.
  // Запишіть розмітку в ordersList.innerHTML.
  const arr = orders
    .map(({ id, customer, product, quantity, status }) => {
      return `
    <li class="order-card">
  <h2>${customer}</h2>
  <p>Товар: ${product}</p>
  <p>Кількість: ${quantity}</p>
  <p>Статус: ${status}</p>
  <button class="js-check-order" type="button" data-id="${id}" ${status !== 'new' ? 'disabled' : ''}>Перевірити</button>
</li>
`;
    })
    .join('');
  ordersList.innerHTML = arr;
}
renderOrders(orders);
// Викличте renderOrders() для масиву orders.
