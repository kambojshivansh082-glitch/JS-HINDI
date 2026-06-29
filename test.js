// // function add(a, b) {
// //     const sum = a + b;
// //     console.log("Sum =", sum);
// // }

// // add(10, 20);


// //  const sum = (a, b) => {
// //   const sum = a+b;
  
// //   console.log("Sum : ",sum)

// //   return sum;
// //  }
// // sum(1,2);

// // (function sum(a, b) {

// //     const result = a + b;

// //     console.log("Sum =", result);

// // })(10, 20);

// // for(let i = 1; i <= 5; i++) {
// //     console.log(i);
// // }

// // for(let i = 1; i <= 5; i++) {
// //     if(i === 3) {
// //         break;
// //     }
// //     console.log(i);
// // }

// // for(let i = 1; i <= 5; i++) {
// //     if(i === 3) {
// //         continue;
// //     }
// //     console.log(i);
// // }

// // let score = 11

// // do{
// //    console.log(score)
// // }while(score <= 10)

// const a = 5000
// {
//     a <= 1200  ? console.log("less than 1200"): console.log("false")

// }


// // function 
//  emi date - 4 
//  penalty when emi  date = 5 =   = 200rs/day
//  emi = 10000



//  let emi = 10000;

// let myDate = new Date()
// let penaltydate = (2026,6,4)

// lateDays = myDate - penaltydate ;

// let penalty = lateDays * 200;
// let total = emi + penalty;

// console.log("Total Amount to Pay: ₹" + total);

const map = new Map();

map.set('IN', 'India');
map.set('USA', 'United States of America');
map.set('Fr', 'France');
map.set('IN', 'India1');

for (const [key, value] of map) {
    console.log(key, ":", value);
}