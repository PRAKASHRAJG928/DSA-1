function patternchTriangle(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<=i;j++){
            res = res + String.fromCharCode(65+j) + " ";
        }
    console.log(res)
    }
}
patternchTriangle(6)

// ! output.

// A 
// A B 
// A B C
// A B C D
// A B C D E
// A B C D E F

function isPatternchTriangle(n){
    let count = 0
    for(i=0;i<n;i++){
         let res = ""
         for (j=0;j<=i;j++){
            res = res + String.fromCharCode(65+count) + " ";
            count++;
        }
        console.log(res)
    }
}
isPatternchTriangle(4)

// ! output.

// A
// B C
// D E F
// G H I J


function isPatternNumberTriangle(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<=i;j++){
            res = res + (j+1) + " ";
        }
        console.log(res)
    }
}
isPatternNumberTriangle(5)

// ! output.

// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5


function isPatternTriangle(n){
    count = 1
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<=i;j++){
            res = res + count + " "
            count++;
        }
        console.log(res)
    }
}
isPatternTriangle(4)

// ! output.


// 1
// 2 3
// 4 5 6
// 7 8 9 10




