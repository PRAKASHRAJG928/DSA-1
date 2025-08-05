// reverse the given string using recursion

let str = 'jsp'

function reverseString(str,i){
   
    if(i==0){
        return str[i]
    }
    return str[i] + reverseString(str,i-1)
}
console.log(reverseString(str,str.length-1))