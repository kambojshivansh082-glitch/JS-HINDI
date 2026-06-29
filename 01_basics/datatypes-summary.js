// Primitive

// 7 primitive data types in JavaScript:
// 1. String, 2. Number ,3.Boolean, 4.Null
// 5.Undefined, 6.Symbol, 7.BigInt


const score = 100;
const scoreValue = 100.5;
const isLoggedIn = false;
const outsideTemp = null;
let userEmail;
const id = Symbol("1234");
const anotherId = Symbol("1234");
console.log(id === anotherId); // false because symbol is unique

const bigNumber = 9007199254740991n;
const anotherBigNumber = 9007199254740991n;
console.log(bigNumber === anotherBigNumber); // true because bigInt is not unique


// Reference (Non primitive) data types in JavaScript:
// 1. Object, 2. Array, 3. Function

const heros = ["Batman", "Superman", "Flash"];
const myObj = {
    name: "Shivansh",
    age: 22,
};

const myFunc = function() {
    console.log("Hello World");
}
console.log("type of bigNumber is ", typeof bigNumber);


//+++++++++++++++++++++++++++++++

// Stack (Primitive) and Heap (Non-Primitive) memory

let myName = "Shivansh";
let anotherName = myName; // it will create a copy of the value in another variable
anotherName = "Shivansh Kamboj"; // it will change the value of another variable but not the original variable


console.log(myName); // Shivansh
console.log(anotherName); // Shivansh Kamboj

let userOne = {
    name: "Shivansh",
    age: 22,
};

let userTwo = userOne; // it will not create a copy of the value in another variable, it will point to the same object in memory
userTwo.age = 23; // it will change the value of age in both userOne and userTwo because they are pointing to the same object in memory
console.log(userOne.age); // 23
console.log(userTwo.age); // 23

