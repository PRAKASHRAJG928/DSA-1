// str = ababcd 
function isStringCount(str){
    let arr =[];
    let res=""
    for(i=0;i<str.length;i++){
        let ch = str[i];
        if(arr.includes(ch)){
            continue;
        }else{
            arr.push(ch);
            count=1;
            for(let j=i+1;j<str.length;j++){
                if(str[j]==ch){
                    count++;
                }
            }
            res = res + ch+ count
        }
    }
    return res;
}
let result1 = isStringCount("ababcd");
console.log(result1);

// ~ output: a2b2c1d1


function isStringCountformat(str){
    let obj = {}
    for( i=0;i<str.length;i++){
        let ch = str[i];
        if(obj[ch]){
            obj[ch] = obj[ch]+1;
        }else{
            obj[ch] = 1;
        }
    }
    let res = ""
    for(let key in obj){
        res = res + key + obj[key];
    }
    return res;

}
let result2 = isStringCountformat("aabacadf")
console.log(result2)

// ~ output: a4b1c1d1f1


