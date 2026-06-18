// Question 1 : Variables //
const myName = "Victor Anih";
const myAge = 19;
const mySchool = "University of Nigeria, Nsukka";

console.log("---Question 1---");
console.log("Name:", myName);
console.log("Age:", myAge);
console.log("School:", mySchool);

// Question 2 : Data Types //
let studentName = "Sunmisire Amore";
let score = 90;
let isPresent = true;

console.log("\n--- Question 2---");
console.log("Student Name:", studentName);
console.log("Score:", score);
console.log("Is Present:", isPresent);

// Question 3 : Operators //
let price = 5000;
let quantity = 5;

console.log("\n---Question 3---");
console.log("Addition :", price + quantity);
console.log("Subtraction :", price - quantity);
console.log("Multiplication", price * quantity);
console.log("Division", price / quantity);

// Queation 4 //
let firstName = "Victor";
let lastName = "Anih";
let age = 20;

console.log("\n---Question 4---");
console.log(`My name is ${firstName} ${lastName} and I am ${age} years old.`);

// Conditional Statements //
let testScore = 60;
let grade;
if (testScore >= 70) {
  grade = "Excellent";
} else if (testScore >= 50) {
  grade = "Pass";
} else {
  grade = "Fail";
}

console.log("\n---Question 5---");
console.log(`score : ${testScore} | Grade : ${grade}`);

// Question 6 : Loops //
console.log("\n---Question 6---");
for (let i = 1; i <= 20; i++) {
  console.log(i);
}
