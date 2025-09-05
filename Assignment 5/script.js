// 1. Take two numbers and show operations
let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));

console.log("Sum:", num1 + num2);
console.log("Difference:", num1 - num2);
console.log("Product:", num1 * num2);
console.log("Quotient:", num1 / num2);


// 2. Array operations
let arr = [23, 5, 87, 12, 45];

let largest = Math.max(...arr);
let smallest = Math.min(...arr);

console.log("Array:", arr);
console.log("Largest:", largest);
console.log("Smallest:", smallest);

let ascending = [...arr].sort((a, b) => a - b);
let descending = [...arr].sort((a, b) => b - a);

console.log("Ascending:", ascending);
console.log("Descending:", descending);


// 4. Student Object
let student = {
  name: "Nitya",
  age: 20,
  grade: "B"
};

// Add new property
student.class = "CSE";

// Update grade
student.grade = "A";

// Display all info
for (let key in student) {
  console.log(key + ":", student[key]);
}


// 5. Array methods (map, filter, reduce)
function processArray(arr) {
  let result = arr
    .filter(num => num % 2 === 0)     // remove odd numbers
    .map(num => num * 2)              // multiply by 2
    .reduce((sum, num) => sum + num, 0); // sum them

  return result;
}

let numbers = [1, 2, 3, 4, 5, 6];
console.log("Result:", processArray(numbers));


