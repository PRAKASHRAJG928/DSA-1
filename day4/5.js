// write a function to return the sum of the external digits of a number.
// 123 => 1+3

// function externalDigitSum(n) {
//   let sum = 0;
//   let temp = n;
//   do {
//     let rem = n % 10;
//     if (n == temp || n <= 9) {
//       sum = sum + rem;
//     }
//     n = Math.floor(n / 10);
//   } while (n > 0);
//   return sum;
// }
// console.log(externalDigitSum(123));

// return both internal and external

function externalInternalDigitSum(n) {
  let external = 0;
  let internal = 0;
  let temp = n;
  do {
    let rem = n % 10;
    if (n == temp || n <= 9) {
    //   external = external + rem;
    n = Math.floor(n / 10);
    continue
    } else {
      internal = internal + rem;
    }
    n = Math.floor(n / 10);
  } while (n > 0);
  return [internal, external];
}
let [internalVal, externalVal] = externalInternalDigitSum(12345);
console.log(`internal sum is ${internalVal}`);
console.log(`external sum is ${externalVal}`);

