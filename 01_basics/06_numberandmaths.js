const score = 400;
console.log(score);

const balance = new Number(100)
console.log(balance);

console.log(balance.toString().length);
console.log(balance.toFixed(1));

const otherNumber = 23.8966

console.log(otherNumber.toPrecision());

console.log(otherNumber.toPrecision(2));
console.log(otherNumber.toPrecision(4));
console.log(otherNumber.toPrecision(3));

const hundreds = 1000000
console.log(hundreds.toLocaleString('en-IN'));//it gives  value by placing commas



//+++++++++++++++++++++Maths+++++++++++++++++++//


console.log(Math);
console.log(Math.abs(-4));//abs convert negative value to  positive value
console.log(Math.round(4.6));//round off value to neaarest
console.log(Math.ceil(4.2));//ceil round off to next integer
console.log(Math.floor(4.9));//floor round off to previous integer
console.log(Math.min(1,2,3,4));
console.log(Math.max(1,2,3,4));

console.log(Math.random());//give value between 0 and 1 or 0 or 1
console.log((Math.random()*10)+1);
console.log(Math.floor(Math.random()*10)+1);

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)



