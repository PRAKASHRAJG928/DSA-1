// function to retrun the sum of all the natural prime numbers up to n

// function sumOfPrime(n) {
//   let sum = 0;
//   for (let i = 1; i <= n; i++) {
//     if (n % i == 0) {
//       continue;
//     } else {
//       sum = sum + i;
//     }
//   }
//   return sum;
// }

// console.log(sumOfPrime(9));

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

function sumOfPrime(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
   let res = isPrime(i)
   if(res){
    sum = sum+i
   }
  }
  return sum;
}

console.log(sumOfPrime(15));
