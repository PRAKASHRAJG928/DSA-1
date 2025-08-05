// write a function to return the pallindrome substring which is having maximum length 
function isPalindrome(str){
    let i=0;
    let j = str.length-1;
    while (i<=j){
        if(str[i]!==str[j]){
            return false;
        }
        i++;
        j--;
    }
    return true;
}


function maxPalindrome(str){
    let max = -Infinity;
    let res = "";
    for(let i= 0;i < str.length;i++){
        for(let j=i;j < str.length;j++){
            let sub = (str.slice(i,j+1))
            let  result = isPalindrome(sub)
            if(result){
                if(sub.length>max){
                    res=sub;
                    max=sub.length;
                }
            }
        }
    }
    return res;
}
console.log(maxPalindrome("abaabc"))
// baab