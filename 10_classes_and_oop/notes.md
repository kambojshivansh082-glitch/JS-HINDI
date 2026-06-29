//JavaScript is prototype-based, but ES6 introduced Classes to make OOP easier.

<!-- OOP (Object Oriented Programming)
A programming style where data and functions are grouped into objects -->


# javascript and classes

## OOP

## Object
- collection of properties and methods
- toLowerCase

## why use OOP
//Everything stays organized.


## parts of OOP
-Object literal 
<!-- Directly creating an object.

const user = {
    username: "Shivansh",
    loginCount: 8
} -->
- Constructor function
<!-- Used to create multiple objects.
function User(username, loginCount){
    this.username = username;
    this.loginCount = loginCount;
}
Create objects:
const user1 = new User("Shivansh", 8);
const user2 = new User("Hitesh", 10); -->
- Prototypes
<!-- JavaScript objects inherit properties and methods through prototypes.
function User(name){
    this.name = name;
}
User.prototype.greet = function(){
    console.log(`Hello ${this.name}`);
}
const user = new User("Shivansh");
user.greet();
Output:
Hello Shivansh -->
- Classes
<!-- Modern syntax for OOP.
class User{
    constructor(username){
        this.username = username;
    }
    greet(){
        console.log(`Hello ${this.username}`);
    }
}
const user = new User("Shivansh");
user.greet(); -->
- Instances (new, this)
<!-- Objects created from constructor functions or classes.
const user1 = new User("Shivansh");
const user2 = new User("Hitesh");
user1 and user2 are instances.
new Keyword
const user = new User("Shivansh");
new does:
Creates empty object {}.
Binds this to that object.
Executes constructor.
Returns object.
this Keyword
Refers to the current object.

const user = {
    username: "Shivansh",

    welcomeMessage(){
        console.log(this.username);
    }
}
Output:
Shivansh -->

## 4 pillars
Abstraction
<!-- Hide unnecessary details and show only essentials.

Example:

const user = {
    login(){
        console.log("Login Successful");
    }
}

User doesn't need to know how login works internally. -->
Encapsulation
<!-- Binding data and methods together.

class User{
    constructor(name){
        this.name = name;
    }

    greet(){
        console.log(`Hello ${this.name}`);
    }
}

Data + Methods are wrapped inside one class. -->
Inheritance
<!-- Child class acquires properties of parent class.

class User{
    constructor(name){
        this.name = name;
    }
}

class Admin extends User{
    constructor(name){
        super(name);
    }
}
const admin = new Admin("Shivansh");

Admin gets properties of User. -->
Polymorphism
<!-- Same method behaves differently.

class Animal{
    sound(){
        console.log("Animal Sound");
    }
}

class Dog extends Animal{
    sound(){
        console.log("Bark");
    }
}
const dog = new Dog();
dog.sound();

Output:

Bark

Same method name, different behavior. -->