const name = "hitesh"
const repoCount = 50;

console.log(name + repoCount + "value"); // it will concatenate the string and number and return a string

console.log(`hello my name is ${name} and my repo count is ${repoCount}`); // it will return a string with the values of name and repoCount

const gameName =  new String("Chess"); // it will create a string object
console.log(gameName);
console.log(gameName[0]);
console.log(typeof gameName); // it will return object because it is a string object

console.log(gameName.__proto__); // it will return the prototype of the string object

console.log(gameName.length); // it will return the length of the string

console.log(gameName.toUpperCase()); // it will return the string in uppercase

console.log(gameName.toLowerCase()); // it will return the string in lowercase

console.log(gameName.charAt(0)); // it will return the character at the specified index

console.log(gameName.indexOf("e")); // it will return the index of the first occurrence of the specified value

const newString = gameName.substring(0, 4); // it will return a new string with the characters from the specified index
console.log(newString);

const anotherString = gameName.slice(1, 4); 
console.log(anotherString);

const newstringone ="     Shivansh      "
console.log(newstringone);
console.log(newstringone.trim()); // it will remove the whitespace from both ends of the string

const url = "https://www.youtube.com/channel/UCWv7vMbMWH4-V0ZXdmDpPBA";
console.log(url.replace("channel", "c")); // it will replace the specified value with the new value

console.log(url.includes('abcd'))

console.log(gameName.split('-'));
