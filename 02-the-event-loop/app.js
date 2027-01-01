// This is the file you fix. The page works, but it freezes.
const statusText = document.querySelector('#status')
const orders = Array.from({ length: 3000 }, (_, i) => ({ id: i + 1 }))

// Slow on purpose. Do not change this function.
function signOrder(order) {
  let h = order.id
  for (let i = 0; i < 120000; i++) h = (h * 31 + i) >>> 0
  return h
}

async function buildReport() {
  statusText.textContent = 'Working...'
  let total = 0
  for (const order of orders) {
    total = (total + signOrder(order)) >>> 0
  }
  statusText.textContent = 'Done: ' + total
}

function cancelReport() {
  statusText.textContent = 'Cancelled'
}

document.querySelector('#build').onclick = buildReport
document.querySelector('#cancel').onclick = cancelReport
