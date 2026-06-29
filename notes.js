// 1. Difference between let, const, and var
// let a = 10;
// const b = 20;
// var c = 30;

// Explain:

// let → can reassign
// const → cannot reassign
// var → function scoped

// 2. Create an Object
// const user = {
//     name: "Shivansh",
//     age: 21
// };

// console.log(user.name);

// 3. Function Declaration vs Arrow Function
// function add(a,b){
//     return a+b;
// }

// const add2 = (a,b) => a+b;

// 4. Array Map
// const nums = [1,2,3];

// const result = nums.map(num => num * 2);

// console.log(result);

// Output:
// [2,4,6]

// 5. Array Filter
// const nums = [1,2,3,4,5];
// const result = nums.filter(num => num > 3);
// console.log(result);

// 6. forEach
// const arr = ["js","java","python"];
// arr.forEach(item => {
//     console.log(item);
// });

// 7. DOM Selection
// const heading = document.querySelector('h1');
// console.log(heading);

// 8. Change Text Using DOM
// document.querySelector('h1').innerHTML =
// "Hello World";

// 9. Create New Element
// const li = document.createElement('li');
// li.innerText = "Python";
// document.querySelector('ul')
// .appendChild(li);

// 10. Remove Element
// document.querySelector('li').remove();

// 11. Event Listener
// document
// .querySelector('button')
// .addEventListener('click', function(){
//     console.log("Button Clicked");
// });

// 12. setTimeout
// setTimeout(() => {
//     console.log("Hello");
// }, 2000);

// 13. setInterval
// const id = setInterval(() => {
//     console.log("Running");
// },1000);

// 14. clearInterval
// clearInterval(id);

// 15. Promise Creation
// const promise = new Promise((resolve,reject)=>{
//     resolve();
// });

// 16. Promise Consumption
// promise.then(()=>{
//     console.log("Resolved");
// });

// 17. async / await
// async function test(){
//     const data = await promise;
//     console.log(data);
// }

// 18. Fetch API
// fetch('https://api.github.com/users/octocat')
// .then(res => res.json())
// .then(data => console.log(data));

// 19. Constructor Function
// function User(name){
//     this.name = name;
// }
// const user = new User("Shivansh");

// 20. Class Example
// class User{
//     constructor(name){
//         this.name = name;
//     }
// }
// const user = new User("Shivansh");

// 21. Inheritance
// class User{
//     constructor(name){
//         this.name = name;
//     }
// }
// class Admin extends User{}
// const a = new Admin("Shivansh");

// 22. Closure
// function outer(){
//     let count = 0;

//     return function(){
//         count++;
//         console.log(count);
//     }
// }
// const fn = outer();
// fn();
// fn();
// Output:
// 1
// 2


// 23. Prototype
// function User(name){
//     this.name = name;
// }
// User.prototype.greet = function(){
//     console.log("Hello");
// }
// const u = new User("Shivansh");
// u.greet();

// 24. Getter and Setter
// class User{
//     constructor(name){
//         this._name = name;
//     }
//     get name(){
//         return this._name.toUpperCase();
//     }
// }
// const u = new User("shivansh");
// console.log(u.name);

// 25. call() Method
// function greet(){
//     console.log(this.name);
// }
// const user = {
//     name: "Shivansh"
// };
// greet.call(user);
// Output:Shivansh