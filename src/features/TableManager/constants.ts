export const validationRules = {
  name: [{ required: true, message: 'Введите имя' }],
  date: [{ required: true, message: 'Выберите дату' }],
  value: [{ required: true, message: 'Введите число (0-100)' }]
};