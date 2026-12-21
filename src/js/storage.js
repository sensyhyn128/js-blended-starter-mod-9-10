const STORAGE_KEY = 'delivery-orders';

const initialOrders = [
  {
    id: 1,
    customer: 'Олена',
    product: 'Ноутбук',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
  {
    id: 2,
    customer: 'Максим',
    product: 'Навушники',
    quantity: 2,
    isAvailable: false,
    status: 'new',
  },
  {
    id: 3,
    customer: 'Ірина',
    product: 'Клавіатура',
    quantity: 1,
    isAvailable: true,
    status: 'new',
  },
];

export function saveOrders(orders) {
  // Перетворіть orders на JSON-рядок і збережіть його за ключем STORAGE_KEY.
  const json = JSON.stringify(orders);
  localStorage.setItem(STORAGE_KEY, json);
}
// saveOrders(initialOrders);

export function loadOrders() {
  // Отримайте дані зі сховища.
  // Якщо їх немає, поверніть [].
  // Виконайте JSON.parse() у try, а в catch поверніть [].
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    return [];
  }

  try {
    const orders = JSON.parse(data);
    return orders;
  } catch {
    console.log('Дані не вдалось розпарсити');
    return [];
  }
}

let savedOrders = [];
// Запишіть у savedOrders результат loadOrders().
savedOrders = loadOrders();
// Якщо масив порожній, створіть копію initialOrders і збережіть її.
if (savedOrders.length === 0) {
  savedOrders = [...initialOrders];
}
export let orders = savedOrders;
