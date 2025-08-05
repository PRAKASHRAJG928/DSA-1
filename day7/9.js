function specialChar(str){
    let count =0;
    for(let i= 0; i<str.length;i++){
     let code = str.charCodeAt(i)
        if(!(code>=65 &&code<=90) &&
        (code>=97 &&code<=122)&&
        (code>=48 &&code<=57)){
            count++
        }
    }
return count;
}
console.log(specialChar('$hell&'))