'use strict';

// 1. Напиши всі можливі варіанти створення функцій.

function doSomething(){
  // function declaration
}

const doSomething2 = function(){
  // function expression
}

const doSomething3 = () => {
  // arrow function
}

(function(){
  // IIFE
})()

// 2. Створи функцію, яка буде виводити кількість переданих їй аргументів.

function showQuantityArgs(){
  return arguments.length
}

// console.log(showQuantityArgs(1, "hello", {}));

// 3. Напиши функцію, яка приймає 2 числа і повертає :
// -1, якщо перше число менше, ніж друге; 
// 1 - якщо перше число більше, ніж друге; 
// 0 - якщо числа рівні.

const compareTwoNums = (number1, number2) => {
  if(!number2 || typeof number1  !== 'number' ||  typeof number2  !== 'number'){
    console.log("Function takes two numbers");
    return
  }
  switch (true) {
    case number1 < number2:
      return -1
    case number1 > number2:
      return 1
    default:
      return 0
  }
}

// console.log(compareTwoNums(6, -8));

// 4. Напиши функцію, яка обчислює факторіал переданого їй числа.

const fact = num => num <= 1 ? 1 : num * fact(num - 1)

// console.log(fact(6));

// 5. Напиши функцію, яка приймає три окремі цифри і перетворює їх в одне число. Наприклад: цифри 1, 4, 9 перетворяться в число 149.

const joinTogether = (num1, num2, num3) => +`${num1}${num2}${num3}`

// console.log(joinTogether(1,5,6));

// 6. Напиши функцію, яка приймає довжину і ширину прямокутника і обчислює його площу. Якщо в функцію передали 1 параметр, то вона обчислює площу квадрата.

const calculateArea = (length, width) => width ? length * width : length ** 2

// console.log(calculateArea(6));

// 7. Напиши функцію, яка перевіряє, чи є передане їй число “досконалим числом”. Досконале число - це число, яке дорівнює сумі всіх своїх дільників.

const isPerfectNumber = (num) => {
  const divisors = [];

  for(let i = 1; i <= num / 2; i++){
    num % i === 0 ? divisors.push(i) : null
  }

  return num === divisors.reduce((acc, num) => acc + num, 0) 
}

// console.log(isPerfectNumber(12));

// 8. Напиши функцію, яка приймає мінімальне і максимальне значення для діапазону, і виводить тільки ті числа з діапазону, які є досконалими. Використовуй написану раніше функцію, щоб дізнатися, чи є це число досконалим.

const getPerfectNums = (minValue, maxValue) => {
  const perfectNumbers = [];
  for(let i = minValue; i <= maxValue; i++){
    isPerfectNumber(i) ? perfectNumbers.push(i) : null
  }

  return !!perfectNumbers.length ? `In range from ${minValue} to ${maxValue} are such perfect numbers: ${perfectNumbers.join(', ')}.` : `There are no perfect numbers in range from ${minValue} to ${maxValue}.`
}

// console.log(getPerfectNums(50, 76));
