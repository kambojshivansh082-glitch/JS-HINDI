//Dates

let myDate = new Date()
console.log(myDate.toString());
console.log(myDate.toDateString);
console.log(myDate.toLocaleString());
console.log(typeof myDate)

//let myCreatedDate = new Date(2026,0,23)
//let myCreatedDate = new Date(2026,0,23,5,3)
//let myCreatedDate = new Date("2026-01-16")
let myCreatedDate = new Date("01-16-2026")

console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now()

console.log(myTimeStamp);
console.log(myCreatedDate.getTime());
console.log(Date.now()/1000);
console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
console.log(newDate);
console.log(newDate.getMonth());
console.log(newDate.getDay());



