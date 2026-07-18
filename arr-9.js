// Given an array of numbers, log only the values greater than 10, using a loop.

const numbs = [5,9,11,4,13,8,19,14]
for(const num of numbs){
    if(num>10){
        console.log(num)
    }
}

console.log('split those two loops')

const numbs2 =[3,7,15,1,20,6,25]
let i = 0
while(i<numbs2.length){
   if(numbs2[i]>10){
        console.log(numbs2[i])

    }
    i++
}
