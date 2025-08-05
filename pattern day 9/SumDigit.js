// ! write a function to return the sum of digit in a given string

function demo(str){
  let sum=0
    for(let i=0;i<str.length;i++){
        let code=str.charCodeAt(i)
        if(code>=48 && code <=57){
           sum = sum +Number(str[i]);
        }
    }
    return sum
}let res = demo("a5bb670d");
console.log(res)
