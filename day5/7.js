// function to check whether the given number is a deseriem number or not.
// it is a number which is equal to the sum of the digits raised to the power of their respective position.

function isDeseriemNumber(n) {
  let sum = 0;
  let count = counts(n);
  let temp = n;
  do {
    let rem = n % 10;
    sum = sum + rem**count
    count--;
    n = Math.floor(n / 10);
  } while (n > 0);
  return temp==sum
 
}
console.log(isDeseriemNumber(125));



function counts(n){
    let count = 0
    do{
        count++
        n=Math.floor(n/10)

    }while(n>0)
return count
}