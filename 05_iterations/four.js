//for...in

const myObject = {
    js: 'javascript',
    cpp: 'C++',
    rb: "ruby",
    swift: "swift by apple"
}

for (const key in myObject) {
    //console.log(`${key} shortcut is for ${myObject[key]}`);
}
//for...in returns the keys of an object.

const programming = ["js", "rb", "py", "java", "cpp"]

for (const key in programming) {
    //console.log(programming[key]);
}

const map = new Map()
map.set('IN', "India")
map.set('USA', "United States of America")
map.set('Fr', "France")
map.set('IN', "India")

for (const key in map) {
    console.log(key);
}

//IT does not find any keys.SO,Nothing is printed
//AND IT WORKS IN works on enumerable object properties.


//for...in iterates over enumerable object properties. A Map stores data internally and does not expose its entries as enumerable properties, so for...in returns nothing. Use for...of or map.forEach() instead.