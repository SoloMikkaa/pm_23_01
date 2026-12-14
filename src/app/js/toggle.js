// ===== Завдання 2: стрілки, що згортають і розгортають розділи =====
function initToggles() {
  const buttons = document.querySelectorAll('.toggle-btn');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      // вміст того самого розділу, де натиснули стрілку
      const body = button.closest('.section').querySelector('.section__body');

      // перемикаємо службовий клас: ховаємо або показуємо вміст
      const isCollapsed = body.classList.toggle('is-collapsed');

      // перемикаємо клас з обертанням стрілки
      button.classList.toggle('is-rotated');

      button.setAttribute('aria-expanded', String(!isCollapsed));
    });
  });
}
