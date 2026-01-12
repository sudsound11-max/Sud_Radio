// ===============================
//   SCRIPT PER PAGINA CHI SIAMO
// ===============================

// STATISTICHE DI VISITA
const stats = {
  visits: 'mgii_visits'
};

function initStats() {
  let visits = parseInt(localStorage.getItem(stats.visits) || '0', 10);
  visits += 1;
  localStorage.setItem(stats.visits, visits.toString());
}

// NOTIFICHE
const notificationToggle = document.getElementById('notification-toggle');
const notificationPanel = document.getElementById('notification-panel');
const notificationBody = document.getElementById('notification-body');
const closeNotifications = document.getElementById('close-notifications');

let notifications = [];

function renderNotifications() {
  if (notifications.length === 0) {
    notificationBody.innerHTML = '<p>Nessuna notifica al momento.</p>';
    return;
  }
  notificationBody.innerHTML = notifications
    .map(n => `<div class="notification-item">${n}</div>`)
    .join('');
}

function addNotification(text) {
  notifications.unshift(text);
  if (notifications.length > 10) notifications = notifications.slice(0, 10);
  renderNotifications();
}

notificationToggle.addEventListener('click', () => {
  notificationPanel.style.display =
    notificationPanel.style.display === 'flex' ? 'none' : 'flex';
});

closeNotifications.addEventListener('click', () => {
  notificationPanel.style.display = 'none';
});

// INIZIALIZZAZIONE
document.addEventListener('DOMContentLoaded', () => {
  initStats();
  renderNotifications();
});
