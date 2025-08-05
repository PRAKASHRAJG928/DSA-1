// function to return the odd digits sum in a given number.

function sumOfOddDigit(n) {
  let sum = 0;
  do {
    let rem = n % 10;
    if (rem % 2 == 1) {
      sum = sum + rem;
    }
    n = Math.floor(n / 10);
  } while (n > 0);
  return sum;
}
console.log(sumOfOddDigit(1234567));
