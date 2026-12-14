// ===== Запуск після завантаження документа =====
document.addEventListener('DOMContentLoaded', () => {
  // 1. ім'я в шапці
  setFullName('personName', FULL_NAME);

  // 3. списки з масивів
  renderSkills(document.getElementById('skillsList'), skills);
  renderJobs(document.getElementById('jobsList'), jobs);

  // 2. стрілки згортання розділів
  initToggles();
});
