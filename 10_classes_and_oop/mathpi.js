//This code demonstrates how JavaScript properties have hidden descriptors (value, writable, enumerable, configurable), how to inspect them using getOwnPropertyDescriptor(), modify them using defineProperty(), and control how object properties behave during iteration.

const descripter = Object.getOwnPropertyDescriptor(Math, "PI")

// console.log(descripter);

// console.log(Math.PI);
// Math.PI = 5
// console.log(Math.PI);

const chai = {
    name: 'ginger chai',
    price: 250,
    isAvailable: true,

    orderChai: function(){
        console.log("chai nhi bni");
    }
}

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

Object.defineProperty(chai, 'name', {
    //writable: false,
    enumerable: true,
    
})

console.log(Object.getOwnPropertyDescriptor(chai, "name"));

for (let [key, value] of Object.entries(chai)) {
    if (typeof value !== 'function') {
        
        console.log(`${key} : ${value}`);
    }
}


// What is a Property Descriptor?

// Metadata about an object's property.

// Example:

// Object.getOwnPropertyDescriptor(obj, "name")
// What does writable: false mean?

// Property value cannot be changed.

// What does enumerable: false mean?

// Property won't appear in loops.

// What does configurable: false mean?

// Property cannot be deleted or reconfigured.

// What does Object.defineProperty() do?

// Changes property behavior.

// Object.defineProperty(obj, 'name', {
//    writable: false
// })
// Why can't Math.PI be changed?

// Because:

// writable: false
// configurable: false