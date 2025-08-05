
// ? write a function to return the first non repeating character to a given string.
function isNonRepeatingCh(str){
        let arr =[];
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
            }
            if(count==1){
                return ch;
            }
        }
        return -1;
    }
    let result = isNonRepeatingCh("ababcd")
    console.log(result);

    // !output: c.

