const hireForm = document.getElementById('hireForm');
const quantityInput = document.getElementById('quantity');
const durationInput = document.getElementById('duration');
const depositInput = document.getElementById('depositPaid');
const totalCostEl = document.getElementById('totalCost');
const ratePerDayEl = document.getElementById('ratePerDay');
const balanceDueEl = document.getElementById('balanceDue');
const historyTable = document.getElementById('historyTable');
const resetBtn = document.getElementById('resetBtn');

const dailyRate = 55000;

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UGX',
    maximumFractionDigits: 0,
  }).format(amount).replace('UGX', 'UGX');
}

function updateSummary() {
  const quantity = Number(quantityInput.value) || 0;
  const days = Number(durationInput.value) || 0;
  const deposit = Number(depositInput.value) || 0;
  const total = quantity * days * dailyRate;
  const balance = Math.max(total - deposit, 0);

  totalCostEl.textContent = formatCurrency(total);
  ratePerDayEl.textContent = formatCurrency(dailyRate);
  balanceDueEl.textContent = formatCurrency(balance);
}

quantityInput.addEventListener('input', updateSummary);
durationInput.addEventListener('input', updateSummary);
depositInput.addEventListener('input', updateSummary);

hireForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const customerName = document.getElementById('customerName').value.trim();
  const phoneNumber = document.getElementById('phoneNumber').value.trim();
  const ninNumber = document.getElementById('ninNumber').value.trim();
  const quantity = Number(quantityInput.value);
  const duration = Number(durationInput.value);
  const deposit = Number(depositInput.value);

  if (!customerName || !phoneNumber || !ninNumber || quantity <= 0 || duration <= 0) {
    alert('Please complete all required fields before saving the hire.');
    return;
  }

  const totalCost = quantity * duration * dailyRate;
  const status = deposit >= totalCost ? 'Paid' : 'Pending';
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${customerName}</td>
    <td>${phoneNumber}</td>
    <td>${ninNumber}</td>
    <td>${quantity}</td>
    <td>${duration}</td>
    <td>${formatCurrency(totalCost)}</td>
    <td>${formatCurrency(deposit)}</td>
    <td><span class="status-badge ${status === 'Paid' ? 'status-paid' : 'status-pending'}">${status}</span></td>
  `;

  historyTable.prepend(row);
  alert('Hire saved successfully.');
  hireForm.reset();
  updateSummary();
});

resetBtn.addEventListener('click', () => {
  hireForm.reset();
  updateSummary();
});

updateSummary();
