import { orders, saveOrders } from './storage.js';
import { renderOrders } from './render-orders.js';
import { startDispatchCountdown } from './countdown.js';

const sendOrdersButton = document.querySelector('.js-send-orders');
const deliveryMessage = document.querySelector('.js-check-summary');

// розбити по двом групам: Реді і нереді. І реді дати статус delivering.


export function setupOrderDelivery(orders) {
  // Додайте click на sendOrdersButton.
  sendOrdersButton.addEventListener('click', (e) => {
    e.target.disabled = true;
    // Знайдіть readyOrders та unavailableOrders.
    const readyOrders = orders.filter(({ status }) => {
      return status === 'ready';
    });
    const unavailableOrders = orders.filter(({ status }) => {
      return status === 'unavailable'
    })
    // Якщо готових немає, покажіть повідомлення й завершіть обробник.
    if (readyOrders.length === 0) {
      deliveryMessage.textContent = `Немає перевірених замовлень, готових до відправки. Не в наявності: ${unavailableOrders.length}`
      e.target.disabled = false;
      return;
    }
    // Змініть ready на delivering, збережіть і відобразіть orders.
    orders.forEach((obj) => {
      if (obj.status === 'ready') {
        obj.status = 'delivering'; 
      }
    })
    deliveryMessage.textContent = `Замовлення доставляються`;
    saveOrders(orders)
    renderOrders(orders)
    // Запустіть startDispatchCountdown(10000).
    // console.log(startDispatchCountdown(5000));  
    startDispatchCountdown(5000)
      // У then() змініть delivering на delivered, збережіть і зробіть рендер.
      .then(() => {
        orders.forEach((obj) => {
          if (obj.status === 'delivering') {
            obj.status = 'delivered'; 
          }
          saveOrders(orders);
          renderOrders(orders);
          deliveryMessage.textContent = `Доставлено: ${readyOrders.length}. Не в наявності: ${unavailableOrders.length}`;
    })
      }).finally(() => {
        e.target.disabled = false;
    })
  })
  
}

// Викличте setupOrderDelivery() для масиву orders.
setupOrderDelivery(orders)