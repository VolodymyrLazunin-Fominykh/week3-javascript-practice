```
// -------- VARIABLES --------
let name = "Volodymyr";      // Can be changed
const age = 17;              // Cannot be changed (constant)
var oldWay = "avoid this";   // Old way - use let/const instead

// -------- DATA TYPES --------
let text = "Hello World";    // String
let number = 42;             // Number
let decimal = 3.14;          // Also a number
let isLearning = true;       // Boolean (true/false)
let nothing = null;          // Intentionally empty
let notDefined;              // undefined

// Arrays (list of values)
let skills = ["HTML", "CSS", "JavaScript"];
console.log(skills[0]);     // "HTML" (starts at index 0!)
console.log(skills.length); // 3

// Objects (key-value pairs)
let person = {
    name: "Volodymyr",
    age: 17,
    isLearning: true
};
console.log(person.name);   // "Volodymyr"
console.log(person["age"]); // 17 (alternative syntax)

// -------- FUNCTIONS --------
// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("World")); // "Hello, World!"

// Arrow function (modern way)
const greetArrow = (name) => {
    return `Hello, ${name}!`;
}
// Even shorter (one line):
const greetShort = (name) => `Hello, ${name}!`;

// Template literals (backtick strings)
let myName = "Volodymyr";
let message = `My name is ${myName} and I am ${age} years old`;
console.log(message);
```
# Day 15 Notes - JS Variables & Functions

## Key Rules
- Use const by default
- Use let if you need to reassign
- Never use var

## String Methods
"hello".toUpperCase()     // "HELLO"
"WORLD".toLowerCase()     // "world"
"hello world".split(" ") // ["hello", "world"]
"  hello  ".trim()        // "hello"
"hello".includes("ell")   // true
"hello".replace("l", "L") // "heLlo"

## Number Methods
Math.round(4.7)           // 5
Math.floor(4.7)           // 4
Math.ceil(4.1)            // 5
Math.max(1, 5, 3)         // 5
Math.random()             // 0.something random

## Template Literals (VERY IMPORTANT)
const name = "World";
const greeting = `Hello, ${name}! Today is ${new Date().toDateString()}`;
// Better than: "Hello, " + name + "!"