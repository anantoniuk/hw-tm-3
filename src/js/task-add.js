// task 1
// Написати скрипт пошуку в рядку
const blacklistedWord1 = "спам";
const blacklistedWord2 = "розпродаж";

const string1 = "Привіт, я Ілон Маск, це не спам, пропоную тобі мільйон!";
const string2 = "Найбільший РОЗПРОДАЖ цього тижня, не пропустіть!";
const string3 = "Рекламна кампанія #jsIsAwesome";

const checkSpamString1 = string1.toLowerCase().includes(blacklistedWord1);
const checkSaleString1 = string1.toLowerCase().includes(blacklistedWord2);

const checkSpamString2 = string2.toLowerCase().includes(blacklistedWord1);
const checkSaleString2 = string2.toLowerCase().includes(blacklistedWord2);

const checkSpamString3 = string3.toLowerCase().includes(blacklistedWord1);
const checkSaleString3 = string3.toLowerCase().includes(blacklistedWord2);

console.log(
  `Перевірка смс 1 на “спам”: ${checkSpamString1}; на “розпродаж”: ${checkSaleString1}`
);
console.log(
  `Перевірка смс 2 на “спам”: ${checkSpamString2}; на “розпродаж”: ${checkSaleString2}`
);
console.log(
  `Перевірка смс 3 на “спам”: ${checkSpamString3}; на “розпродаж”: ${checkSaleString3}`
);

// task 2
// Створити разом з учнями скрипт, який буде отримувати від користувача число (кількість хвилин) і буде виводити рядок в форматі часу як результат. Наприклад 80 виведе 01:20 450 - 07:30. Можете використати наступні формули

const qustion = "Введіть кількість хвилин:";
const totalMinutes = prompt(qustion);

const numberHours = totalMinutes / 60;
const hours = Math.floor(numberHours % 60);
const modHours = String(hours).padStart(2, 0);
const minutes = totalMinutes % 60;
const modMinutes = String(minutes).padStart(2, 0);
console.log(` ${modHours}:${modMinutes}`);
