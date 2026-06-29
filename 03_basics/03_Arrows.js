//this refers to the current object that is executing the code
// //ex:const user = {
//     username: "Shivansh",
//     welcomeMessage: function() {
//         console.log(`${this.username}, welcome`);
//     }
// }

// user.welcomeMessage();
// Output:Shivansh, welcome

// Problem with Regular Functions
// function chai() {
//     let username = "Shivansh";
//     console.log(this.username);
// }

// chai();
// output:undefined


// Arrow Functions
// Syntax
// const addTwo = (num1, num2) => {
//     return num1 + num2;
// }

const user = {
    username: "sk",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);
    }

}

//  user.welcomeMessage()
//  user.username = "sam"
//  user.welcomeMessage()

//console.log(this);

//  function chai(){
//      let username = "hitesh"
//      console.log(this.username);
//  }

//  chai()

// const chai =  () => {
//     let username = "hitesh"
//     console.log(this.username);
// }


// chai()

// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// const addTwo = (num1, num2) =>  num1 + num2

// const addTwo = (num1, num2) => ( num1 + num2 )
