//This code demonstrates how Object.defineProperty() can create getter and setter properties, allowing controlled access to object data and automatic transformations such as converting email and password values to uppercase when accessed.
function User(email, password){
    this._email = email;
    this._password = password

    Object.defineProperty(this, 'email', {
        get: function(){
            return this._email.toUpperCase()
        },
        set: function(value){
            this._email = value
        }
    })
    Object.defineProperty(this, 'password', {
        get: function(){
            return this._password.toUpperCase()
        },
        set: function(value){
            this._password = value
        }
    })

}

const chai = new User("chai@chai.com", "chai")

console.log(chai.email);


// What does Object.defineProperty() do?

// Adds or modifies a property and its behavior.

// Object.defineProperty(obj, "name", {...})
// What are Getters?

// Functions automatically called when reading a property.

// console.log(user.email)
// What are Setters?

// Functions automatically called when assigning a property.

// user.email = "abc@gmail.com"
// Why use _email instead of email?

// To avoid infinite recursion.

// What is the output?
// console.log(chai.email);

// Output:

// CHAI@CHAI.COM