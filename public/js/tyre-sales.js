const tyreForm = document.getElementById('tyreForm');
const tyreTypeSelect = document.getElementById('tyreType');
const customerNameInput = document.getElementById('customerName');
const phoneNumberInput = document.getElementById('phoneNumber');
const paymentStatusSelect = document.getElementById('paymentStatus');
const priceInput = document.getElementById('price');
const stockInput = document.getElementById('stock');
const brandNameEl = document.getElementById('brandName');
const sizeValueEl = document.getElementById('sizeValue');
const priceValueEl = document.getElementById('priceValue');
const historyTable = document.getElementById('historyTable');
const resetBtn = document.getElementById('resetBtn');

const tyreItems = {
  joyroad: {
    name: 'Joyroad',
    size: '234/55R',
    price: 220000,
    stock: 24,
  },
  linglong: {
    name: 'Linglong',
    size: '234/55R',
    price: 220000,
    stock: 18,
  },
  dunlop: {
    name: 'Dunlop',
    size: '215/60R19',
    price: 260000,
    stock: 12,
  },
};

function formatUGX(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'UGX', maximumFractionDigits: 0 }).format(value).replace('UGX', 'UGX');
}

function updateTyreDetails() {
  const selected = tyreTypeSelect.value;
  if (!selected || !tyreItems[selected]) {
    priceInput.value = 'UGX 0';
    stockInput.value = '0';
    brandNameEl.textContent = '—';
    sizeValueEl.textContent = '—';
    priceValueEl.textContent = 'UGX 0';
    return;
  }

  const tyre = tyreItems[selected];
  priceInput.value = formatUGX(tyre.price);
  stockInput.value = tyre.stock;
  brandNameEl.textContent = `${tyre.name}`;
  sizeValueEl.textContent = tyre.size;
  priceValueEl.textContent = formatUGX(tyre.price);
}

function addSaleToHistory(sale) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${sale.customerName}</td>
    <td>${sale.phoneNumber}</td>
    <td>${sale.tyreLabel}</td>
    <td>${formatUGX(sale.price)}</td>
    <td>${sale.stock}</td>
    <td><span class="status-badge ${sale.paymentStatus === 'paid' ? 'status-paid' : 'status-pending'}">${sale.paymentStatus === 'paid' ? 'Paid' : 'Pending'}</span></td>
  `;
  historyTable.prepend(row);
}

function resetForm() {
  tyreForm.reset();
  updateTyreDetails();
}

tyreTypeSelect.addEventListener('change', updateTyreDetails);
resetBtn.addEventListener('click', resetForm);

tyreForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const selected = tyreTypeSelect.value;
  const customerName = customerNameInput.value.trim();
  const phoneNumber = phoneNumberInput.value.trim();
  const paymentStatus = paymentStatusSelect.value;

  if (!customerName || !phoneNumber || !selected || !paymentStatus) {
    alert('Please complete all required fields before submitting.');
    return;
  }

  const tyre = tyreItems[selected];
  const sale = {
    customerName,
    phoneNumber,
    tyreLabel: `${tyre.name} ${tyre.size}`,
    price: tyre.price,
    stock: tyre.stock,
    paymentStatus,
  };

  addSaleToHistory(sale);
  alert(`Tyre sale saved for ${customerName}.`);
  resetForm();
});

updateTyreDetails();
