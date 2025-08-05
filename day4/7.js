// functionto check if the number is prime or not
//  prime number is a number which is divisible by 1 or itself
function isPrime(n){
    if(n<=1) return false;
    for(let i= 2; i<n; i++){
        if(n%i==0){
            return false
        }
    }
    return true
}
console.log(isPrime(15));