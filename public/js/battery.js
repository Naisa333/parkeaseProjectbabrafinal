const batteryType = document.getElementById('batteryType');
const batteryPrice = document.getElementById('batteryPrice');
const batteryForm = document.getElementById('batteryForm');
const resetBtn = document.getElementById('resetBtn');

const batteryPrices = {
  n50: 220000,
  n70: 300000,
  n100: 650000,
  hire: 5000,
};

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'UGX',
    maximumFractionDigits: 0,
  }).format(value).replace('UGX', 'UGX');
}

function updatePrice() {
  const selection = batteryType.value;
  if (!selection || !batteryPrices[selection]) {
    batteryPrice.textContent = 'UGX 0';
    return;
  }

  batteryPrice.textContent = formatCurrency(batteryPrices[selection]);
}

batteryType.addEventListener('change', updatePrice);

batteryForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(batteryForm);
  const customerName = formData.get('customerName').trim();
  const type = formData.get('batteryType');
  const paymentStatus = formData.get('paymentStatus');

  if (!customerName || !type || !paymentStatus) {
    alert('Please complete all fields before submitting.');
    return;
  }

  const saleDetails = {
    customerName,
    batteryType: type,
    price: batteryPrices[type],
    paymentStatus,
  };
//actually send to server now
  try{
    const res = await fetch('/batterySales', {
      method: 'POST',
      body: formData //sends as multipart/form-data
    });
        
      
    
  if (!res.ok) {
    alert('sale submitted successfull !');
    batteryForm.reset();
    updatePrice();
  } else {
    alert('server error saving sale')
  }
  } catch(err){
    console.error(err);
    alert('Network error')
  }
});



