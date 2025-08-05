function isNumberPattern(n){
    odd = 1;
    even =2;
    for(i=0;i<n;i++){
        let res = " "
        for(j=0;j<i+1;j++){
            if(i%2!==0){
            res = res + even + " "
            even = even + 2;
            }else{
                res = res + odd + " "
                odd = odd + 2;
            }
        }
        console.log(res)
    }
}
isNumberPattern(7)

// ! output

// 1 
// 2 4 
// 3 5 7
// 6 8 10 12
// 9 11 13 15 17




function isPatternMirror(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<(n-i-1);j++){
            res = res + " " + " ";
        }
            for(k=0;k<i+1;k++){
            res = res + "*" + " ";
            }  
    console.log(res)

    }
}

isPatternMirror(5)

// !output

//         * 
//       * * 
//     * * *
//   * * * *
// * * * * *


function isPatternMirror1(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<i;j++){
            res = res + " " + " ";
        }
            for(k=0;k<n-i;k++){
            res = res + "*" + " ";
            }  
    console.log(res)

    }
}

isPatternMirror1(5)
// !output

// * * * * *
//   * * * *
//     * * *
//       * *
//         *



function isPatternMirror2(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<(n-i-1);j++){
            res = res + " " + " ";
        }
            for(k=0;k<(2*i+1);k++){
            res = res + "*" + " ";
            }  
    console.log(res)

    }
}

isPatternMirror2(5)

// ! output
//         *
//       * * *
//     * * * * *
//   * * * * * * *
// * * * * * * * * *


function isPatternMirror3(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<i;j++){
            res = res + " " + " ";
        }
            for(k=0;k<2*(n-i)-1;k++){
            res = res + "*" + " ";
            }  
    console.log(res)

    }
}

isPatternMirror3(5)

// ! output

// * * * * * * * * *
//   * * * * * * *
//     * * * * *
//       * * *
//         * 
                                   

