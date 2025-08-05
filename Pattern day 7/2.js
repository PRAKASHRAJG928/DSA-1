
function isPatternNumber(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + (j+1) + " ";
        }
        console.log(res)
    }
}
isPatternNumber(5)

// ! output

// 1 2 3 4 5 
// 1 2 3 4 5 
// 1 2 3 4 5
// 1 2 3 4 5
// 1 2 3 4 5



// ? reverse pattern.

function isPatternReverseNumber(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=n;j>0;j--){
            res = res + j + " ";
        }
        console.log(res)
    }
}
isPatternReverseNumber(5)

// ! output

// 5 4 3 2 1 
// 5 4 3 2 1 
// 5 4 3 2 1
// 5 4 3 2 1
// 5 4 3 2 1


function isPattern1(n){
    count = 1
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + count + " "
        }
        count++;
        console.log(res)
    }
}
isPattern1(5)

// ! output.

// 1 1 1 1 1 
// 2 2 2 2 2 
// 3 3 3 3 3
// 4 4 4 4 4
// 5 5 5 5 5


function isPattern2(n){
    count = 1
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + count + " "
        count++;
        }
        console.log(res)
    }
}
isPattern2(5)


// ! output.

// 1 2 3 4 5 
// 6 7 8 9 10 
// 11 12 13 14 15
// 16 17 18 19 20
// 21 22 23 24 25





