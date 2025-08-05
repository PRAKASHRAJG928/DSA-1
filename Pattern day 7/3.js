
function patternch1(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + String.fromCharCode(65+j) + " ";
        }
    console.log(res)
    }
}
patternch1(6)



// ! output.

// A B C D
// A B C D
// A B C D
// A B C D


function isPatternch2(n){
    for(i=0;i<n;i++){
         let res = ""
         for (j=0;j<n;j++){
            res = res + String.fromCharCode(65+i) + " ";
        }
        console.log(res)
    }
}
isPatternch2(5)

// ! output.

// A A A A A 
// B B B B B 
// C C C C C
// D D D D D
// E E E E E


function isPatternch3(n){
    let count = 0
    for(i=0;i<n;i++){
         let res = ""
         for (j=0;j<n;j++){
            res = res + String.fromCharCode(65+count) + " ";
            count++;
        }
        console.log(res)
    }
}
isPatternch3(5)

// ! output.

// A B C D E 
// F G H I J 
// K L M N O
// P Q R S T
// U V W X Y
