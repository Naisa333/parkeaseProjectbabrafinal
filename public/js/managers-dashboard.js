const dateParts = new Date();
const dateString = dateParts.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
const timeString = dateParts.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });

function updateDashboardDateTime() {
  document.querySelectorAll('#sidebarDate, #topbarDate').forEach((el) => { el.textContent = dateString; });
  document.querySelectorAll('#sidebarTime, #topbarTime').forEach((el) => { el.textContent = timeString; });
}

function setupLogout() {
  const logoutButton = document.querySelector('.logout');
  if (!logoutButton) return;
  logoutButton.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}

updateDashboardDateTime();
setupLogout();
