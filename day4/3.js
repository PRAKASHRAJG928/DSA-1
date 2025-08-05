// function ti check if the number is strong number or not, strong number means the number equal to its sum of factorial of the digits.

function factorial(n) {
  let fact = 1;
  for (i = 1; i <= n; i++) {
    fact = fact * i;
  }
  return fact;
}
// console.log(factorial(4));

function isStrongNumber(n) {
  let sum = 0;
  let temp = n;
  do {
    let rem = n % 10;
    let fact = factorial(rem);
    sum = sum + fact;
    n = Math.floor(n / 10);
  } while (n > 0);
  if(temp==sum){
    console.log('value is strong');
  }
  else{
    console.log('value not strong');
  }
}
isStrongNumber(145)