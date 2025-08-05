// given an array find the sum of all the elements of an array using recursion

let arr =[1,3,2,4,5]
// function sumOfArrayEle(arr){
    
//     if(arr.length==1){
//         return arr[0]
//     }
//     return arr[0] + sumOfArrayEle(arr.slice(1))
// }
// console.log(sumOfArrayEle(arr))


function sumOfEle(arr, i, j){
    if(i==j){
        return arr[i]
    }
    if(i>j){
        return 0
    }
    return arr[i]+ arr[j]+sumOfEle(arr, i+1,j-1)
}
console.log(sumOfEle(arr,0,arr.length-1))
 