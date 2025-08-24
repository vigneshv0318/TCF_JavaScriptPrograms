function fibonacci(n) {
  let sequence = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    sequence.push(a);
    [a, b] = [b, a + b];
  }
  return sequence;
}
// Usage Example:
console.log(fibonacci(5)); // Output: [0, 1, 1, 2, 3]
