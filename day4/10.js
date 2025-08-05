// function to return the sum of the prime digits in a given number
// function to return the frequency of a given digit in a given number
// function to return the odd digits sum in a given number.
// function to return the reverse of a given number
// 123 => 321
// rem = rem *10 + res

// ? function to count the number of prime digits in a given number(isPrime)

function isPrime(n) {
  if (n <= 1) return false;
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

function countPrimeDigits(num) {
  let count = 0;
  do {
    let rem = num % 10;
    if (isPrime(rem)) {
      count = count + 1;
    }
    num = Math.floor(num / 10);
  } while (num > 0);
  return count;
}
console.log(countPrimeDigits(6542378));
