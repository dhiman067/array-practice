// Given an array of numbers, calculate and log the total sum, using a loop.
const numbs = [5,9,11,4,13,8,19,14,2]
let sum = 0
for(let i = 0 ; i<numbs.length; i++){
    sum = sum+numbs[i]
    
}
console.log(sum)


// for(const num of numbs){
//     sum=sum+num
// }
// console.log(sum)


// let i = 0
// while(i<numbs.length){
//     sum = numbs[i]+sum
//     i++
// }
// console.log(sum)