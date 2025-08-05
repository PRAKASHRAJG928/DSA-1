// write a function to print palindrome substring or not 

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

function issubstring(str){
    for(i=0;i<str.length;i++){
        for(j=i;j<str.length;j++){
            let s1 = (str.slice(i,j+1))
            let res = isPalindrome(s1)
            if(res){
                console.log(s1)
            }
        }
    }

}
issubstring("abaabc")


