// Combining Arrays
// Instructions:

// Create two arrays of your choice.
// Use the concat method to combine the two arrays into a new array.
// Print both the original arrays and the combined array using console.log().

const fruits = ['guava', 'lichi', "papaye"]
const animals =['tiger', 'dolphin', 'lion', 'zebra']
const fruitsNanimals = fruits.concat(animals)
console.log(fruits)
console.log(animals)
console.log(fruitsNanimals)
console.log(fruitsNanimals.indexOf('lion'))

// for (const fruitAnimal of fruitsNanimals){
//     console.log(fruitAnimal)
// }

let i = 0
while(i<animals.length){
    console.log(animals[i])
    i++
}