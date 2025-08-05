function isPatternTriangle(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<(n-i-1);j++){
            res = res + " " + " ";
        }
            for(k=0;k<(2*i+1);k++){
                if (i==n-1||k==0||k==(2*i)){
                res = res + "*" + " ";
                }else{
                    res = res + " " + " ";

                }
            }  
    console.log(res)

    }
}

isPatternTriangle(5)

// !output

//         * 
//       *   * 
//     *       *
//   *           *
// * * * * * * * * *



function isPatternTriangle1(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<i;j++){
            res = res + " " + " ";
        }
            for(k=0;k<(2*n-i-1);k++){
                if (i==0||k==0||k==(2*(n-i)-2)){
                res = res + "*" + " ";
                }else{
                    res = res + " " + " ";

                }
            }  
    console.log(res)

    }
}

isPatternTriangle1(5)

// ! output.

// * * * * * * * * *
//   *           *
//     *       *
//       *   *
//         *

