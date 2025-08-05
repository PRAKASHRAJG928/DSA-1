function isPatternReverseStar(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n-i;j++){
            res = res + "* ";

        }
        console.log(res)
    }
}
isPatternReverseStar(5)

// !output.

// * * * * * 
// * * * * 
// * * *
// * *
// *


function isPatternReverseNumber(n){
    for(i=0;i<n;i++){
        let row = "";
        for(j=0;j<n-i;j++){
            row = row + (j+1) + " "
        }
         console.log(row)
    }
}
isPatternReverseNumber(5)

// ! output.


// 1 2 3 4 5
// 1 2 3 4
// 1 2 3
// 1 2
// 1



function isreversePatternAbc(n){
    for(i=0;i<n;i++){
        let res = "";
        for(j=0;j<n-i;j++){
            res = res + String.fromCharCode(65+j) + " ";
        }
        console.log(res)
    }

}
isreversePatternAbc(6)


// ! output.

// A B C D E F 
// A B C D E 
// A B C D
// A B C
// A B
// A


function isReverseString(str){
    for(i=0;i<str.length;i++){
        let res =""
        for(j=0;j<str.length-i;j++){
            res = res + str[j]+ " "
        }
        console.log(res)
    }

}
isReverseString("hello")

// ! output.

// h e l l o
// h e l l
// h e l
// h e
// h