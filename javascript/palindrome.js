function isPalindrome(str) {
  let reversed = str.split('').reverse().join('');
  return str === reversed;
}
// Usage Example:
console.log(isPalindrome('madam')); // Output: true
