// ===== ЛР5: завантаження даних з data.json засобами AJAX (Fetch API) =====

// Завантажує JSON-файл і перетворює відповідь на об'єкт даних
async function loadData(url) {
  const response = await fetch(url);

  // fetch не вважає помилкою відповіді 404/500 — перевіряємо самі
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

// Показує коротке службове повідомлення над резюме
function showError(message) {
  const alert = document.createElement('div');
  alert.className = 'alert alert-danger text-center mb-0 rounded-0';
  alert.setAttribute('role', 'alert');
  alert.textContent = message;

  document.querySelector('.resume').prepend(alert);
}
