
// ==========================================
// JAVASCRIPT: VAR, LET AND CONST SCOPES
// ==========================================


// 1. VAR - FUNCTION SCOPE
// ------------------------------------------

// var is function-scoped, NOT block-scoped.
// It can be accessed outside if, for, and other blocks,
// as long as it is inside the same function.

function varExample() {
    if (true) {
        var name = "John";
    }

    console.log(name); // John (accessible outside the block)
}

varExample();


// var is accessible throughout the function.

function testVar() {
    var age = 25;

    if (true) {
        console.log(age); // 25
    }
}

testVar();


// var can be redeclared and reassigned.

var city = "Delhi";
var city = "Mumbai"; // Redeclaration allowed
city = "Pune";       // Reassignment allowed

console.log(city); // Pune



// 2. LET - BLOCK SCOPE
// ------------------------------------------

// let is block-scoped.
// It can only be accessed inside the { } block
// where it is declared.

if (true) {
    let message = "Hello World";
    console.log(message); // Hello World
}

// console.log(message); 
// ReferenceError: message is not defined


// let is accessible inside its block.

if (true) {
    let score = 100;

    if (true) {
        console.log(score); // 100
    }
}

// console.log(score); // ReferenceError


// let can be reassigned but NOT redeclared
// in the same scope.

let marks = 90;
marks = 95; // Allowed

// let marks = 100; // SyntaxError


// let in loops creates a separate binding
// for each iteration.

for (let i = 0; i < 3; i++) {
    setTimeout(() => {
        console.log("let loop:", i);
    }, 100);
}

// Output:
// let loop: 0
// let loop: 1
// let loop: 2



// 3. CONST - BLOCK SCOPE
// ------------------------------------------

// const is also block-scoped.
// It cannot be accessed outside its block.

if (true) {
    const country = "India";
    console.log(country); // India
}

// console.log(country); // ReferenceError


// const cannot be reassigned or redeclared.

const PI = 3.14;

// PI = 3.14159; // TypeError
// const PI = 3.14159; // SyntaxError


// IMPORTANT:
// const objects and arrays can still be modified.
// Their reference cannot be reassigned.

const user = {
    name: "John",
    age: 25
};

user.age = 26; // Allowed
user.name = "Alex"; // Allowed

console.log(user);

// user = {}; // TypeError


const numbers = [1, 2, 3];

numbers.push(4); // Allowed

console.log(numbers); // [1, 2, 3, 4]

// numbers = [5, 6]; // TypeError



// 4. FUNCTION SCOPE VS BLOCK SCOPE
// ------------------------------------------

function scopeExample() {

    if (true) {
        var a = 10;   // Function scoped
        let b = 20;   // Block scoped
        const c = 30; // Block scoped
    }

    console.log(a); // 10

    // console.log(b); // ReferenceError
    // console.log(c); // ReferenceError
}

scopeExample();



// 5. GLOBAL SCOPE
// ------------------------------------------

// Variables declared outside functions and blocks
// are available throughout their accessible scope.

var globalVar = "I am global var";
let globalLet = "I am global let";
const globalConst = "I am global const";

function accessGlobal() {
    console.log(globalVar);
    console.log(globalLet);
    console.log(globalConst);
}

accessGlobal();



// 6. HOISTING
// ------------------------------------------

// var is hoisted and initialized with undefined.

console.log(hoistedVar); // undefined

var hoistedVar = 100;


// let and const are also hoisted,
// but remain in the Temporal Dead Zone (TDZ)
// until their declaration is evaluated.

// console.log(hoistedLet); // ReferenceError
let hoistedLet = 200;

// console.log(hoistedConst); // ReferenceError
const hoistedConst = 300;



// 7. NESTED BLOCK SCOPE
// ------------------------------------------

let outer = "Outer scope";

{
    let inner = "Inner scope";

    console.log(outer); // Outer scope
    console.log(inner); // Inner scope

    {
        let nested = "Nested scope";

        console.log(outer);  // Outer scope
        console.log(inner); // Inner scope
        console.log(nested); // Nested scope
    }

    // console.log(nested); // ReferenceError
}

// console.log(inner); // ReferenceError



// ==========================================
// 8. SUMMARY
// ==========================================

/*
------------------------------------------------
KEY DIFFERENCES
------------------------------------------------

VAR:
- Function scoped
- Can be redeclared
- Can be reassigned
- Hoisted and initialized with undefined
- Does not respect block scope

LET:
- Block scoped
- Cannot be redeclared in the same scope
- Can be reassigned
- Hoisted but remains in TDZ
- Respects block scope

CONST:
- Block scoped
- Cannot be redeclared in the same scope
- Cannot be reassigned
- Must be initialized during declaration
- Hoisted but remains in TDZ
- Object and array contents can be modified

------------------------------------------------
BEST PRACTICE
------------------------------------------------

1. Use const by default.
2. Use let when reassignment is needed.
3. Avoid var in modern JavaScript.

*/
