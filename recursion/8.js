// recursion function to find the sum of degits of a given number.

// let number = 12345;
// function sumOfDegits(n) {
//   if (n == 0) return 0;
//   return (n % 10) + sumOfDegits(Math.floor(n / 10));
// }
// console.log(sumOfDegits(number));


let number = 12345;
function sumOfDegits(n) {
  if (n <=9) return n;
  return (n % 10) * sumOfDegits(Math.floor(n / 10));
}
console.log(sumOfDegits(number));
