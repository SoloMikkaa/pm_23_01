// ===== Запуск після завантаження документа =====
document.addEventListener('DOMContentLoaded', async () => {
  // стрілки згортання розділів (ЛР4)
  initToggles();

  try {
    // ЛР5: усі дані беремо з data.json замість захардкоджених значень
    const data = await loadData('data/data.json');

    // повне ім'я з полів firstName і lastName
    setFullName('personName', `${data.person.firstName} ${data.person.lastName}`);
    setFullName('personPosition', data.person.position);

    // списки з масивів файлу даних
    renderSkills(document.getElementById('skillsList'), data.skills);
    renderSkills(document.getElementById('hobbiesList'), data.hobbies, 'bar bar--dark');
    renderJobs(document.getElementById('jobsList'), data.jobs);
  } catch (error) {
    showError(`Не вдалося завантажити дані (${error.message}). Запустіть сторінку через локальний сервер (npx gulp).`);
  }
});
