// function to return the frequency of a given digit in a given number
// num = 1223 and target = 2 then return 2

function frequency(n, target) {
  let count = 0;
  do {
    let rem = n % 10;
    if (rem == target) {
      count = count + 1;
    }
    n = Math.floor(n / 10);
  } while (n > 0);
  return count
}
console.log(frequency(1223,2));
