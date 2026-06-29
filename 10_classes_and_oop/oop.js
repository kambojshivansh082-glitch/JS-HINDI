//This code is the constructor function and new keyword example

const user = {
    username: "hitesh",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        //console.log("Got user details from database");
        // console.log(`Username: ${this.username}`);
        console.log(this);
    }

}



//console.log(user.username)
//console.log(user.getUserDetails());
// console.log(this);


function User(username, loginCount, isLoggedIn){
    this.username = username;
    this.loginCount = loginCount;
    this.isLoggedIn = isLoggedIn

    this.greeting = function(){
        console.log(`Welcome ${this.username}`);

    }

    return this
}

const userOne = new User("hitesh", 12, true)
const userTwo = new User("ChaiAurCode", 11, false)
console.log(userOne.constructor);
//console.log(userTwo);

// What is a Constructor Function?

// A function used to create multiple similar objects.

// function User(name){
//     this.name = name;
// }
// Why use new?

// Creates a new object instance.

// What does this refer to inside a constructor?

// The newly created object.

// What is constructor?

// A property that points to the function that created the object.

// userOne.constructor === User
// Why use prototypes?

// To share methods among all objects and save memory.