// 

function tribonachi(n){
    if(n==1){
        return 0
    }
    if(n==2 || n==3){
        return 1
    }
    return tribonachi(n-1)+tribonachi(n-2)+tribonachi(n-3)
}
console.log(tribonachi(7))