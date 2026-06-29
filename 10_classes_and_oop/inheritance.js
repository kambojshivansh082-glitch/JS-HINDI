//This code demonstrates ES6 class inheritance where Teacher extends User, uses super() to inherit parent properties, gains access to parent methods like logMe(), and verifies inheritance using instanceof.
class User {
    constructor(username){
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class Teacher extends User{
    constructor(username, email, password){
        super(username)
        this.email = email
        this.password = password
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new Teacher("chai", "chai@teacher.com", "123")

chai.logMe()
const masalaChai = new User("masalaChai")

masalaChai.logMe()

console.log(chai instanceof User);



// What is Inheritance?

// A mechanism where one class acquires properties and methods of another class.

// What does extends do?
// class Teacher extends User

// Allows Teacher to inherit from User.

// What does super() do?

// Calls the parent class constructor.

// super(username)
// Why must super() be called first?

// Because this cannot be used in a child class before calling super().

// What does instanceof do?

// Checks whether an object belongs to a class.

// chai instanceof User

// Output:

// true