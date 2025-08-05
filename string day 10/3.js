// let str = "a5b2c4"

function countToString(str){
    let res=""
    let i=0
    while(i<str.length){
        let code = str.charCodeAt(i);
        if(code>=48 && code <=57){
            let no_of_digit = 0;
            let count=0;
            for(let j=i;j<=str.length;j++){
                let code2=str.charCodeAt(j)
                if(code2>=48 && code2<=57){
                    no_of_digit++;
                    count = count*10 + Number(str[j]);
                }else{
                    i=j;
                    res=res+str[j-no_of_digit-1].repeat(count);
                    break;               
                 }
            }
        }else{
            i++;
        }
    }
    return res
}

console.log(countToString("a12b1c4"));

// aaaaaaaaaaaabcccc