// string to substring let str = "abcd"   eg: a ab abc abcd,b bc bcd,c cd,d


function substring(str){
    for(i=0;i<str.length;i++){
        for(j=i;j<str.length;j++){
            console.log(str.slice(i,j+1))
        }
    }
    
}
substring("abcd");

// output.
// a
// ab
// abc
// abcd
// b
// bc
// bcd
// c
// cd
// d

