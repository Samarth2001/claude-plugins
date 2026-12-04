const orders = [
  { id: 1042, customer: 'Amara Okonkwo-Fitzgerald', status: 'paid', total: 129.5 },
  { id: 1043, customer: 'Lin Wei', status: 'failed', total: 18 },
  { id: 1044, customer: 'Sebastián Ruiz', status: 'paid', total: 2310 },
]

const tbody = document.getElementById('orders')

function render() {
  tbody.replaceChildren()
  for (const order of orders) {
    const row = document.createElement('tr')
    row.innerHTML = `
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td><span class="status ${order.status}"></span></td>
      <td>$${order.total}</td>
      <td><button class="delete" data-id="${order.id}"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 4h10M6 4V2h4v2M5 4l1 10h4l1-10" stroke="currentColor" fill="none"/></svg></button></td>`
    tbody.append(row)
  }
}

tbody.addEventListener('click', event => {
  const button = event.target.closest('.delete')
  if (!button) return
  const index = orders.findIndex(o => o.id === Number(button.dataset.id))
  orders.splice(index, 1)
  render()
})

async function load() {
  try {
    const response = await fetch('/api/orders')
    if (!response.ok) throw new Error(String(response.status))
  } catch (error) {
    const message = document.getElementById('error')
    message.textContent = `Error ${error.message}`
    message.hidden = false
  }
  render()
}

load()
