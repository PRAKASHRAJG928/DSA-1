// ! write a function to return the longest word in a given sentence

function demo(str){
    let length=0;
    let start=0;end=0
    let max=-Infinity
    for(let i=0;i<str.length;i++){
       if(str[i]==" "){
            if(length>max){
                 max=length
                end=i-1;
                start=i-length
            }
            length=0
        }else{
          length++
        }
    }
    if(length>max){
        max=length;
        end=str.length
        start=str.length-length
    }
    return str.slice(start,end+1)
    }

let res = demo("the sentence is  wonderful very big ");
console.log(res)
