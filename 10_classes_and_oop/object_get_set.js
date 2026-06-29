//This code demonstrates prototype-based inheritance using Object.create(), where tea inherits getter/setter properties from User, and JavaScript resolves property access through the prototype chain.
const User = {
    _email: 'h@hc.com',
    _password: "abc",


    get email(){
        return this._email.toUpperCase()
    },

    set email(value){
        this._email = value
    }
}

const tea = Object.create(User)
console.log(tea.email);


// What does Object.create() do?

// Creates a new object whose prototype is the specified object.

// const tea = Object.create(User)
// What is the prototype of tea?
// User
// What is the output?
// console.log(tea.email)

// Output:

// H@HC.COM
// What is this inside getter?
// this === tea

// The object that accessed the property.

// Why can tea access email even though it doesn't have email?

// Because JavaScript uses the prototype chain:

// tea
//  ↓
// User

// and finds the getter in User.