// 1. Calculate the sum of all numbers in an array (using a loop)

function sumArray(array) {

  // Define sum var
  let sum = 0;

  // For loop to add elements
  for (const element of array) {
      sum += element;
  }

  // Return sum
  return sum;
}

// Test for sum array
let testArray = [1, 2, 3, 4, 5]; // 15

// TODO: display the sum of the array in the console
console.log(sumArray(testArray));