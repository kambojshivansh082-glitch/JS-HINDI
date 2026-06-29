function sayMyName(){
    console.log("S");
    console.log("H");
    console.log("I");
    console.log("V");
    console.log("A");
    console.log("NSH");
}

//sayMyName()//this function is used for execution 

 //function addTwoNumbers(number1, number2){
   //  console.log(number1 + number2);
 //}

 function addTwoNumbers(number1, number2){

     let result = number1 + number2
     return result
    return number1 + number2
}

const result = addTwoNumbers(3, 5)

//console.log("Result: ", result);


function loginUserMessage(username = "sam"){
    if(!username){
        console.log("PLease enter a username");
        return
    }
    return `${username} just logged in`
}

//  console.log(loginUserMessage("shivansh"))
//  console.log(loginUserMessage(""))

function calculateCartPrice(val1, val2, ...num1){
    return num1
}

 //console.log(calculateCartPrice(200, 400, 500, 2000))//here 200 and 400 goes in val1,val2 and other two values come here

 const user = {
    username: "shivansh",
    prices: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.prices}`);
}

// handleObject(user)
handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 400, 100, 600]

function returnSecondValue(getArray){
    return getArray[1]
}

 console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 400, 500, 1000])); 