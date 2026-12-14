// ===== Завдання 1: підстановка повного імені =====
// Знаходить елемент за id і записує ім'я в його текстовий вміст.
// textContent вставляє лише текст (без HTML), тому це безпечно.
function setFullName(elementId, fullName) {
  const element = document.getElementById(elementId);

  if (!element) {
    return;
  }

  element.textContent = fullName;
}
