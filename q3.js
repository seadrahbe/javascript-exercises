// 3. Remove duplicates from an array (using a loop). FYI: array.includes(element) checks if an element is in an array
function removeDuplicates(array) {

  // Define length variable for shortness
  let len = array.length - 1;

  // For loop to see if element repeated
  for (const element of array) {

    // Define element index and remaingin array
    let loc = array.indexOf(element);
    let slice = array.slice(loc);

    // If element in rest of array, remove self
    if (slice.includes(element)){
      array.splice(loc, 1);
    }

  }

  // Return
  return array;
}

// Test for remove duplicates

let testArray3 = [1, 2, 3, 4, 5, 1, 2, 3, 4, 5]; // [1, 2, 3, 4, 5]

// TODO: display the array with duplicates removed in the console
console.log(removeDuplicates(testArray3));