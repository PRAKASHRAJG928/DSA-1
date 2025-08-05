
function isPattern1(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<i+1;j++){
            res = res + "* ";

        }
        console.log(res)
    }
}
isPattern1(5)


// ! output.

// * 
// * * 
// * * *
// * * * *
// * * * * *

// or.

function isPattern2(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<=i;j++){
            res = res + "* ";

        }
        console.log(res)
    }
}
isPattern2(5)

// ! output.

// * 
// * * 
// * * *
// * * * *
// * * * * *





