const marvel_heros = ["thor","Ironman","spiderman"]
const dc_heros = ["superman","flash","batman"]

//marvel_heros.push(dc_heros)

// console.log(marvel_heros);//here dc heros  all 3 characters becomes 1 array

// console.log(marvel_heros[3][1]);//it is 3 array 1 element which is flash

// const allHeross = marvel_heros.concat(dc_heros)
// console.log(allHeross);

const all_new_heros = [...marvel_heros,...dc_heros]//it is used same as concat function
// console.log(all_new_heros)

const another_array = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const real_another_array = another_array.flat(Infinity)//flat(infinity)gives output in which all elements come in one bracket
console.log(real_another_array)


console.log(Array.isArray("Shivansh"))//gives output false
console.log(Array.from("Shiv"))//output:['s','h','i','v']
console.log(Array.from({name: "hitesh"}))//output is empty array

let score1 = 100
let score2 = 200
let score3 = 300

console.log(Array.of(score1,score2,score3))
