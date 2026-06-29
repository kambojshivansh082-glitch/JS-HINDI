//This code demonstrates how getters and setters allow controlled access to object properties, enabling data transformation (uppercase email, modified password) while safely storing values in internal variables like _email and _password.

class User {
    constructor(email, password){
        this.email = email;
        this.password = password
    }

    get email(){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }

    get password(){
        return `${this._password}hitesh`
    }

    set password(value){
        this._password = value
    }
}

const hitesh = new User("h@hitesh.ai", "abc")
console.log(hitesh.email);


// What are Getters?

// Methods that run when reading a property.

// get email(){
//    return this._email
// }
// What are Setters?

// Methods that run when assigning a value.

// set email(value){
//    this._email = value
// }
// Why use _email instead of email?

// To avoid infinite recursion.

// When is a Getter called?
// console.log(user.email)

// Getter runs automatically.

// When is a Setter called?
// user.email = "abc@gmail.com"

// Setter runs automatically.