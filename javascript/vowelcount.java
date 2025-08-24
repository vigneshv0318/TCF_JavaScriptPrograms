function countVowels(str) {
  return (str.match(/[aeiou]/gi) || []).length;
}
// Usage Example:
console.log(countVowels('hello world')); // Output: 3
