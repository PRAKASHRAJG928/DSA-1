// function to check whether a given number is power of 3 or not


function isPowerOfTwo_2(n) {
    if(n==1) return false
    while(n!=1){
        if(n%3!==0){
            return false
        }
        n =Math.floor(n/3)
    }
    return true
}
console.log(isPowerOfTwo_2(6));


