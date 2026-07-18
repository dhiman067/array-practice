// Checking if it's an Array
// Instructions:

// Create different variables, each containing either an array or a non-array value.

// Now use isArray to check if each variable is an array.

// Print a message to the console indicating whether each variable is an array or not.
const players = ['ronaldo', 'neymar', 'mbappe']
const numbers = 23
const ifArray = Array.isArray(players)
console.log(ifArray)

if(ifArray){
    console.log('it is and array')
}
else{
    console.log('it is not array')
}

if(Array.isArray(numbers)){
    console.log("array")
}
else{
    console.log("not array")
}