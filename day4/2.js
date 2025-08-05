// function to check whether the given number is perfect number or not.
// a perfect number is a number that is equal to the sum of the proper divisors.

function isPerfectNumber(n) {
  let sum = 0;
  for (let i = 1; i<= Math.floor(n / 2); i++) {
    if(n%i==0){
        sum= sum+i
    }r
  }
  if(sum==n){
    console.log('it is a perfect square');
  }
  else{
    console.log('not perfect square');
  }
}
isPerfectNumber(12);