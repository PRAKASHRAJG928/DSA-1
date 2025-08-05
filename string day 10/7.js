// let str1 = "abcd"  
// let str2 = "mno"
// concate 2 string alternatively
// output : "ambncod"

function concate(str1,str2){
    let res = "";
    i=0;
    j=0;
    while(i < str1.length || j < str2.length){
        if(str1[i]){
            res = res + str1[i];
        }
        if(str2[j]){
            res = res + str2[j];
        }
        i++;
        j++;
    }
    return res;
}

console.log(concate("abcd","mno"))

// output : ambncod
