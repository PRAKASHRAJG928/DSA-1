// ~ pattern.

function isPattern(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + "*" + " ";
        }
        console.log(res)
    }
}
isPattern(5)

// ! output

// * * * * * 
// * * * * * 
// * * * * * 
// * * * * * 
// * * * * * 



