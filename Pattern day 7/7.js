function isPatternNumberTriangle(str){

    for(i=0;i<str.length;i++){
        let res = ""
        for(j=0;j<=i;j++){
            res = res + str[j]  + " ";
        }
        console.log(res)
    }
}
isPatternNumberTriangle("welcome")

// ! output.

// w 
// w e 
// w e l
// w e l c
// w e l c o
// w e l c o m
// w e l c o m e