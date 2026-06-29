// Immediately Invoked Function Expressions (IIFE)


(function chai(){
    // named IIFE
    console.log(`DB CONNECTED`);
})();

( (name) => {
    console.log(`DB CONNECTED TWO ${name}`);
} )('hitesh')

// What is IIFE?
// A function that runs immediately after it is created.

// Syntax
// (function chai() {
//     console.log("DB Connected");
// })();
// output:DB Connected

// Arrow Function IIFE
// (() => {
//     console.log("Arrow IIFE");
// })();
// output:Arrow IIFE

// Passing Parameters
// ((name) => {
//     console.log(`Hello ${name}`);
// })("Shivansh");
// output:Hello Shivansh