function repeatingConsecutive(str){
    for(let i = 0 ; i<str.length-1; i ++){
        if(str[i]==str[i+1]){
            return str[i]
        }
    }
    return -1;
}
console.log(repeatingConsecutive('abaccdd'))