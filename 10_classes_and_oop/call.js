//This code teaches the call() method in JavaScript and how to borrow a function's execution context (this).

function SetUsername(username){
    //complex DB calls
    this.username = username
    console.log("called");
}

function createUser(username, email, password){
    SetUsername.call(this, username)
   
    this.email = email
    this.password = password
}

const chai = new createUser("chai", "chai@fb.com", "123")
console.log(chai);






// Difference Between call, apply, bind
// call():Executes immediately.
// fn.call(obj, arg1, arg2)
// apply():Executes immediately but arguments are passed as array.
// fn.apply(obj, [arg1, arg2])
// bind(): Returns a new function.
// const newFn = fn.bind(obj)
// newFn()
// Why use call()-To explicitly set the value of this.
// What is the output?
// SetUsername.call(this, username)
// It sets:
// this.username = username
// on the current object.
// Why not simply write SetUsername(username)?
// Because the function gets its own execution context and doesn't attach properties to the current object.
// What does new do here?
// Creates empty object
// Binds this
// Calls constructor
// Returns object