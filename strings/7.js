
//! fuction to return the count of vowels in a given string.

function isVowel(char){
    char = char.toLowerCase();
    if(char == 'a' || char == 'e' || char == 'i' || char == 'o' || char == 'u'){
        return true;
    } else {
        return false;
    }
}

function countVowels(str){
    let count = 0;
    for(let i = 0; i < str.length; i++){
        if(isVowel(str[i])){
            count++;
        }
    }
    return count;
}
console.log(countVowels("Javascript")); // Output: 8