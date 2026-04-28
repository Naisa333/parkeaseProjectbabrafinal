const addUserButton = document.getElementById('addUserButton');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalButton = document.getElementById('closeModalButton');
const cancelUserButton = document.getElementById('cancelUserButton');
const saveUserButton = document.getElementById('saveUserButton');
const logoutButton = document.getElementById('logoutButton');
const usersTable = document.getElementById('usersTable');
const totalUsers = document.getElementById('totalUsers');
const activeUsers = document.getElementById('activeUsers');
const adminUsers = document.getElementById('adminUsers');

const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const roleSelect = document.getElementById('role');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const currentUsers = [
  { name: 'Grace Achieng', email: 'grace@example.com', role: 'Admin', status: 'Active' },
  { name: 'Samuel Opiyo', email: 'samuel@example.com', role: 'Manager', status: 'Active' },
  { name: 'Joy Namata', email: 'joy@example.com', role: 'Attendant', status: 'Inactive' },
];

function openModal() {
  modalBackdrop.classList.add('open');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  clearForm();
}

function clearForm() {
  fullNameInput.value = '';
  emailInput.value = '';
  phoneInput.value = '';
  roleSelect.value = '';
  passwordInput.value = '';
  confirmPasswordInput.value = '';
}

function refreshCounters() {
  totalUsers.textContent = currentUsers.length;
  activeUsers.textContent = currentUsers.filter((user) => user.status === 'Active').length;
  adminUsers.textContent = currentUsers.filter((user) => user.role === 'Admin').length;
}

function renderUserRow(user) {
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${user.name}</td>
    <td>${user.email}</td>
    <td>${user.role}</td>
    <td><span class="badge ${user.status === 'Active' ? 'badge-active' : 'badge-inactive'}">${user.status}</span></td>
  `;
  usersTable.appendChild(row);
}

function addUser() {
  const name = fullNameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const role = roleSelect.value;
  const password = passwordInput.value;
  const confirmPassword = confirmPasswordInput.value;

  if (!name || !email || !phone || !role || !password || !confirmPassword) {
    alert('Please fill in every field to save the user.');
    return;
  }

  if (password !== confirmPassword) {
    alert('Passwords must match.');
    return;
  }

  const user = { name, email, role, status: 'Active' };
  currentUsers.push(user);
  renderUserRow(user);
  refreshCounters();
  closeModal();
}

addUserButton.addEventListener('click', openModal);
closeModalButton.addEventListener('click', closeModal);
cancelUserButton.addEventListener('click', closeModal);
saveUserButton.addEventListener('click', addUser);
logoutButton.addEventListener('click', () => { window.location.href = 'index.html'; });

window.addEventListener('click', (event) => {
  if (event.target === modalBackdrop) {
    closeModal();
  }
});

currentUsers.forEach(renderUserRow);
refreshCounters();
