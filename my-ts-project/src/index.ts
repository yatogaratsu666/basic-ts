let userName: string = "Алексей";
let userAge: number = 25;
let isActive: boolean = true;
let emptyValue: null = null;
let notDefined: undefined = undefined;
let skills: string[] = ["HTML", "CSS", "JavaScript"];

console.log("Начальные значения");
console.log("Имя:", userName);
console.log("Возраст:", userAge);
console.log("Активен:", isActive);
console.log("Null:", emptyValue);
console.log("Undefined:", notDefined);
console.log("Навыки:", skills);

userName = "Михаил";
userAge = 26;
isActive = false;

console.log("Измененные значения");
console.log("Новое имя:", userName);
console.log("Новый возраст:", userAge);
console.log("Новый статус активности:", isActive);

let scores: number[] = [85, 92, 78, 64, 99];
console.log("Операции с массивами");
console.log("Исходный массив:", scores);

scores.push(50);
console.log("После добавления 50:", scores);

let removedElement = scores.pop();
console.log("Удален элемент:", removedElement);
console.log("Массив после удаления:", scores);

console.log("Длина массива:", scores.length);

scores.sort((a, b) => a - b);
console.log("Отсортированный массив:", scores);
