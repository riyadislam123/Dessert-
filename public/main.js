const ordersList = document.querySelector('#orders');
const statElements = document.querySelectorAll('.stat');
const refreshButton = document.querySelector('#refresh');
const baseUrl = '/api/orders';

const statusMap = {
  active: { label: 'Active', color: '#28a745' },
  completed: { label: 'Completed', color: '#0d6efd' },
  pending: { label: 'Pending', color: '#fd7e14' }
};

async function fetchOrders() {
  refreshButton.disabled = true;
  refreshButton.textContent = 'Loading…';

  try {
    const response = await fetch(baseUrl);
    if (!response.ok) {
      throw new Error('Failed to load orders');
    }

    const data = await response.json();
    renderOrders(data.items ?? []);
  } catch (error) {
    console.error(error);
    ordersList.innerHTML = '<li class="order order--error">Unable to load orders. Please try again.</li>';
  } finally {
    refreshButton.disabled = false;
    refreshButton.textContent = 'Refresh';
  }
}

function formatDate(dateString) {
  if (!dateString) return 'Ongoing';
  return new Date(dateString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function renderOrders(orders) {
  ordersList.innerHTML = '';

  const stats = { active: 0, completed: 0, pending: 0, total: 0 };

  orders.forEach(order => {
    stats.total += parseCurrency(order.amount);
    if (stats[order.status] !== undefined) {
      stats[order.status] += 1;
    }

    const item = createOrderItem(order);
    ordersList.appendChild(item);
  });

  if (orders.length === 0) {
    ordersList.innerHTML = '<li class="order order--empty">No orders found.</li>';
  }

  updateStats(stats);
}

function createOrderItem(order) {
  const template = document.querySelector('#order-template');
  const element = template.content.firstElementChild.cloneNode(true);

  const meta = statusMap[order.status];
  element.querySelector('.order__status').style.backgroundColor = meta?.color ?? '#6c757d';
  element.querySelector('.order__id').textContent = order.id;
  element.querySelector('.order__amount').textContent = order.amount;
  element.querySelector('.order__title').textContent = order.title;
  element.querySelector('.order__client').textContent = `Client: ${order.client}`;
  element.querySelector('.order__dates').textContent = `${formatDate(order.start_date)} — ${formatDate(order.end_date)}`;
  element.querySelector('.order__chip').textContent = meta?.label ?? 'Unknown';
  element.querySelector('.order__chip').dataset.status = order.status;

  return element;
}

function updateStats(stats) {
  statElements.forEach(statElement => {
    const key = statElement.dataset.stat;
    const valueElement = statElement.querySelector('.stat__value');

    if (key === 'total') {
      valueElement.textContent = formatCurrency(stats.total);
    } else {
      valueElement.textContent = stats[key];
    }
  });
}

function parseCurrency(amount) {
  const numeric = Number(amount.replace(/[^0-9.-]+/g, ''));
  return Number.isFinite(numeric) ? numeric : 0;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0
  }).format(amount);
}

refreshButton.addEventListener('click', fetchOrders);

fetchOrders();
