import { orders, saveOrders } from './storage.js';
import { renderOrders } from './render-orders.js';

const ordersList = document.querySelector('.js-orders');

export function checkOrder(order) {

  // Поверніть проміс із затримкою 1000 мс.
  return new Promise((resolve, reject) => {
    let timeoutID = setTimeout(() => {
      if (order.isAvailable) {
        resolve({ id: order.id, status: 'ready' });
      }
      else {
        reject({ id: order.id, status: 'unavailable' })
      }
    }, 1000)
  })
  // Для доступного товару викличте resolve() зі статусом ready.
  // Для недоступного — reject() зі статусом unavailable.
}

export function setupOrderCheck(orders) {
  // Додайте делегований слухач click на ordersList.+
  ordersList.addEventListener('click', (event) => {
    if (event.target.nodeName !== 'BUTTON') return;
    // Знайдіть кнопку й замовлення за data-id. +
    const buttonID = Number(event.target.dataset.id);
    // Вимкніть кнопку та викличте checkOrder(order).+
    event.target.disabled = true;
    const order = orders.find(({ id }) => id === buttonID);
    console.log(order);
    // console.log(checkOrder(order));

    // Обробіть результат через then(), catch() і finally().
    checkOrder(order).then((result) => {
      order.status = result.status
    }).catch((error) => {
      order.status = error.status
    }).finally(() => {
      // У finally() збережіть і повторно відобразіть orders.
      saveOrders(orders);
      renderOrders(orders);
    });
  })




}

// Викличте setupOrderCheck() для масиву orders.
setupOrderCheck(orders);
