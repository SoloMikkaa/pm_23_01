// ===== Завдання 3: побудова розмітки з масивів =====

// Навички або хобі: для кожного елемента масиву — підпис і смужка прогресу
// barClass дозволяє обрати вигляд смужки ('bar' — помаранчева, 'bar bar--dark' — темна)
function renderSkills(container, items, barClass = 'bar') {
  if (!container) {
    return;
  }

  // перед вставленням очищаємо контейнер
  container.innerHTML = '';

  const html = items.map((skill) => `
    <div class="col-6">
      <div class="${barClass}">
        <span class="bar__label">${skill.name}</span>
        <div class="progress" role="progressbar" aria-label="${skill.name}"
             aria-valuenow="${skill.level}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-bar" style="width: ${skill.level}%"></div>
        </div>
      </div>
    </div>
  `).join('');

  container.insertAdjacentHTML('beforeend', html);
}

// Досвід роботи: для кожного елемента масиву — блок article
function renderJobs(container, items) {
  if (!container) {
    return;
  }

  // перед вставленням очищаємо контейнер
  container.innerHTML = '';

  const html = items.map((job) => `
    <article class="job row g-3">
      <div class="col-4 text-end">
        <p class="job__company mb-0">${job.company}</p>
        <p class="job__place mb-0">${job.place}</p>
        <p class="job__years mb-0">${job.years}</p>
      </div>
      <div class="col-8">
        <h3 class="item-title mb-1">${job.position}</h3>
        <p class="text mb-0">${job.description}</p>
      </div>
    </article>
  `).join('');

  container.insertAdjacentHTML('beforeend', html);
}
