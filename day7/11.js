function frequency(str,target) {
    let count  =0
    for (let i = 0; i < str.length; i++) {
     if(target == str[i]){
        count++
     }
    }
    return count;
  }
  console.log(frequency("ababbaa",'a'));
  