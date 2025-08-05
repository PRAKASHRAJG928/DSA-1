// function to return the reverse of a given number
// 123 => 321
// rem = rem *10 + res

function reverseOfNumber(n) {
  let reverse = 0;
  do {
    let rem = n % 10;
    reverse = reverse* 10 + rem;
    n = Math.floor(n / 10);
  } while (n > 0);
  return reverse;
}
console.log(reverseOfNumber(1234));
// reverseOfNumber(1234)