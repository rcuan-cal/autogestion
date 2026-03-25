// fibonacci.js
// Objective: Create a function that calculates the nth Fibonacci number

/**
 * Calculates the nth Fibonacci number.
 * @param {number} n The index in the Fibonacci sequence.
 * @returns {number} The nth Fibonacci number.
 */
function fibonacci(n) {
  if (n < 0) return 0;
  if (n <= 1) return n;
  
  let a = 0, b = 1, temp;
  for (let i = 2; i <= n; i++) {
    temp = a + b;
    a = b;
    b = temp;
  }
  return b;
}

// Requirement: Execute the script for the 6th number
const index = 6;
const result = fibonacci(index);

console.log(`The ${index}th Fibonacci number is: ${result}`);
