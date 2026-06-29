var c = 300
let a = 300
if (true) {
    let a = 10
    const b = 20
   console.log("INNER: ", a);
    
}

// console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
   // console.log(website);
    
     two()

}

// one()

if (true) {
    const username = "sk"
    if (username === "sk") {
        const website = " youtube"
         console.log(username + website);
    }
    // console.log(website);
}

//console.log(username);

// Global Scope
// let a = 10;//Accessible everywhere.

// Block Scope//Accessible only inside block.
// if(true){
//     let a = 20;
// }
// ex:
// let a = 100;

// if(true){
//     let a = 10;
//     console.log(a);
// }

// console.log(a);

// 10
// 100