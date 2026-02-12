/* 4. Write a program that checks if a given string is a palindrome (using a loop).
A palindrome is a word, number, or other sequence of characters that reads the same forward and backward (assume there will be no spaces, tabs or punctuation).
*/

function checkPalindrome(textInput) {

  // Define reversed string, length
  let reversed = "";
  len = textInput.length;

  // For loop to add letters to reversed in reverse order
  for (let i = len; i >= 0; i--) {
    reversed += textInput.charAt(i);
  }

  // Return boolean
  return reversed === textInput;

}

// Test for palindrome
let testString = "racecar"; // true
let testString2 = "hello"; // false

// TODO: display the result of the test strings in the console
console.log(checkPalindrome(testString));
console.log(checkPalindrome(testString2));