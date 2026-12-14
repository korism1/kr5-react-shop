export const initialFormData = {
  name: '', email: '', phone: '', delivery: 'pickup', address: '', comment: '', consent: false,
};

export function normalizePhone(value) {
  const phone = value.trim();
  if (!/^\+?[\d\s()-]+$/.test(phone)) return null;

  const digits = phone.replace(/\D/g, '');
  if (!/^[78]\d{10}$/.test(digits)) return null;
  return `+7${digits.slice(1)}`;
}

export function validateOrderForm(formData) {
  const errors = {};
  const name = formData.name.trim().replace(/\s+/g, ' ');
  const email = formData.email.trim();
  const address = formData.address.trim();
  const comment = formData.comment.trim();

  if (!name) errors.name = 'Укажите имя.';
  else if (name.length < 2 || name.length > 70 || !/^\p{L}[\p{L}\p{M} .’'-]*$/u.test(name)) {
    errors.name = 'Введите имя из 2–70 символов без цифр.';
  }

  if (!email) errors.email = 'Укажите e-mail.';
  else if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = 'Введите e-mail в формате name@example.ru.';
  }

  if (!normalizePhone(formData.phone)) errors.phone = 'Введите 11 цифр, начиная с +7 или 8.';
  if (formData.delivery === 'courier' && (address.length < 10 || address.length > 180)) {
    errors.address = 'Укажите город, улицу и дом (10–180 символов).';
  }
  if (comment && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  } else if (comment.length > 500) {
    errors.comment = 'Сократите комментарий до 500 символов.';
  }
  if (!formData.consent) errors.consent = 'Подтвердите согласие.';

  return errors;
}
