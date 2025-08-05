// function to convert binary to decimal

function binaryToDecimal(n) {
  let binary = 0;
  let i = 0;
  do {
    let rem = n % 10;
    binary = binary + rem *( 2 ** i);
    i++;
    n = Math.floor(n / 10);
  } while (n > 0);

  return binary;
}
console.log(binaryToDecimal(1010));
