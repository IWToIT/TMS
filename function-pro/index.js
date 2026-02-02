// Задача 1
const fibonacci = [
  0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 987,
];

const map = () => {
  fibonacci.map((num) => {
    console.log(num);
  });
};

map();

// Задача 2
// arrow function
const users = ["Darya", "Masha", "Denis", "Vitaliy", "Polina", "Anton"];
let newArr = [];

// const filterArrowFn = () => {users.map((user, i) => {
//   newArr.push(`member ${i + 1}: ${user}`)
// })}

// filterArrowFn()
// function declaration
function filterFn() {
  users.map((user, i) => {
    newArr.push(`member ${i + 1}: ${user}`);
  });
}

filterFn();
console.log(newArr);

// Задача 3
const numbers = [7, -4, 32, -90, 54, 32, -21];
let filteredArr = [];

// function declaration
// function getPositiveNumbers () {
//   numbers.filter((num) => {
//     if (num > 0) {
//       filteredArr.push(num);
//     }
//   });
// };

// getPositiveNumbers();

// arrow function
const getPositiveNumbers = () => {
  numbers.filter((num) => {
    if (num > 0) {
      filteredArr.push(num);
    }
  });
};

getPositiveNumbers();
console.log(filteredArr);

// Задача 4
// arrow function
let result = 0;

// const getSumNumbers = () => {
//   fibonacci.reduce((acc, num) => {
//     result = acc + num;
//     return result;
//   }, 0);
// }

// getSumNumbers();

// function declaration
function getSumNumbers() {
  fibonacci.reduce(function (acc, num) {
    result = acc + num;
    return result;
  }, 0);
}

getSumNumbers();
console.log(result);

// Задача 5
const numbers2 = [5, 9, 13, 24, 54, 10, 13, 99, 1, 5];
let evenNumber = 0;

// function declaration
// function getFirstevenNumber() {
//   numbers2.find(function (num) {
//     if (num % 2 === 0) {
//       evenNumber = num;
//       return evenNumber;
//     }
//   });
// }

// getFirstevenNumber();

// arrow function
const getFirstevenNumber = () => {
  numbers2.find((num) => {
    if (num % 2 === 0) {
      evenNumber = num;
      return evenNumber;
    }
  });
}

getFirstevenNumber();
console.log(evenNumber);
