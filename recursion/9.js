// recursion function to find the GCD of 2 numbers using uclids algorithm.

function gcd(a,b){
    if(b==0){
        return a
    }
    return gcd(b,a%b)
}
console.log(gcd(25,15))