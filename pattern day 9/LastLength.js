// ! write a function to return the last word length in a given string

function demo(str){
    let length=0;
    for(let i=str.length-1;i>0;i--){
        if(str[i]==" "){
            break;
        }else{
            length++
        }
    }
    return length
}
let res=demo("the sky is blue")
console.log(res)
