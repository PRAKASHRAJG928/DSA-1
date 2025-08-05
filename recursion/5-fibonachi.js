// recursion function to print the curresponding fibonachi element for a given value n.

function fibonachi(n) {
  if (n == 1) {
    return 0;
  }
  if (n == 2) {
    return 1;
  }
  return fibonachi(n - 1)+ fibonachi(n - 2);
}
console.log(fibonachi(5));


