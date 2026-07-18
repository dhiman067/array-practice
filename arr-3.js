// . Checking Array Membership with ‘includes’
// Instructions:

// Create an array of books containing different book.

// Use the includes method to check if the array contains a javascript book.

// Print a message to the console indicating whether the element is present in the array or not.

const books = ['pride & prejudice','billy & tom', 'babel', 'learn JS']

const Checking = books.includes('learn JS')

if(Checking){
console.log('the book is present')
}
else{
    console.log('the book is not present')
}