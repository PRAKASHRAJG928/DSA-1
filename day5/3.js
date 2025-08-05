// function to check whether a given number is power of 2 or not

// function isPowerOfTwo_1(n){
//     for (let i = 0; i<n;i++){
//         let res = 2**i
//         if(res==n){
//             return true
//         }
//         if(res>n){
//             return false
//         }
//     }
// }
// console.log(isPowerOfTwo_1(128));

function isPowerOfTwo_2(n) {
    if(n==1) return false
    while(n!=1){
        if(n%2!==0){
            return false
        }
        n =Math.floor(n/2)
    }
    return true
}
console.log(isPowerOfTwo_2(600));


