// function to return the count of consecutive characters which are vowels

function count() {
  let str = "aeious";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if(isVowel(str[i]) && isVowel()){

    }
  }
  return res;
}

console.log(count());

function isVowel(char){
    char = char.toLowerCase()
    if(char=='a' || char=="e" || char=='i' || char =='o' || char=='u'){
        return true
    }
    else{
        return false
    }
}
console.log(isVowel('a'))