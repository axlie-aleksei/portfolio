// Получаем элементы формы и поля
const form = document.getElementById('registrationForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Обработчик отправки формы
form.addEventListener('submit', function(event) {
  event.preventDefault(); // предотвращаем отправку формы по умолчанию
  let isValid = true;

  // Очистка предыдущих ошибок
  emailError.textContent = '';
  passwordError.textContent = '';

  // Валидация email
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailValue) {
    emailError.textContent = 'Email обязателен';
    isValid = false;
  } else if (!emailPattern.test(emailValue)) {
    emailError.textContent = 'Введите корректный email';
    isValid = false;
  }

  // Валидация пароля
  const passwordValue = passwordInput.value.trim();
  if (!passwordValue) {
    passwordError.textContent = 'Пароль обязателен';
    isValid = false;
  } else if (passwordValue.length < 6) {
    passwordError.textContent = 'Пароль должен быть не менее 6 символов';
    isValid = false;
  }

  // Если всё валидно, можно отправлять форму
  if (isValid) {
    alert('Форма успешно отправлена!');
    form.reset(); // очищаем форму после успешной отправки
  }
});
