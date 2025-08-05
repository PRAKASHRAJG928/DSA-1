function isPattern(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(j==0||i==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern(5)

// ! output.

// *
// *
// *
// *
// * * * * *

function isPattern1(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(j==0||i==0){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern1(5)

// ! output.

// * * * * *
// *
// *
// *
// *


function isPattern2(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern2(5)

// ! output.


// * * * * *
//         *
//         *
//         *
//         *



function isPattern3(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==n-1||j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern3(5)

// ! output.

        
//         *
//         *
//         *
//         *
// * * * * *



function isPattern4(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==0||j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern4(5)

// ! output.

// * * * * *
// *       *
// *       *
// *       *
// *       *


function isPattern5(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==0||i==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern5(5)

// ! output.

// * * * * *
// *
// *
// *
// * * * * *

function isPattern6(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==n-1||i==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern6(5)

// ! output.

// * * * * *
//         *
//         *
//         *
// * * * * *



function isPattern7(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(j==0||j==n-1||i==j){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern7(5)

// ! output.

// *       *
// * *     *
// *   *   *
// *     * *
// *       *


function isPattern8(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(j==0||j==n-1||i+j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern8(5)

// ! output.


// *       *
// *     * *
// *   *   *
// * *     *
// *       *



function isPattern9(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||i==n-1||i+j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern9(5)

// ! output.

// * * * * *
//       *
//     *
//   *
// * * * * *



function isPattern10(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||i==n-1||i==j){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern10(5)

// ! output.

// * * * * *
//   *
//     *
//       *
// * * * * * 




function isPattern11(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern11(5)

// ! output.

// * * * * *
//     *
//     *
//     *
//     *



function isPattern12(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==j||i+j==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern12(5)

// ! output.

// *       *
//   *   *
//     *
//   *   *
// *       *


function isPattern13(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==0||i==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern13(5)

// ! output.

// * * * * *
// *
// * * * * *
// *
// *



function isPattern14(str){
    for(i=0;i<str.length;i++){
        let res = ""
        for(j=0;j<str.length;j++){
            if(i==j||i+j==str.length-1){
            res = res + str[i] + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern14("welcome")

// ! output.

// w           w
//   e       e
//     l   l
//       c
//     o   o
//   m       m
// e           e


function isPattern15(str){
    for(i=0;i<str.length;i++){
        let res = ""
        for(j=0;j<str.length;j++){
            if(i==j||i+j==str.length-1){
            res = res + str[j] + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern15("welcome")

// ! output.

// w           e
//   e       m
//     l   o
//       c
//     l   o
//   e       m
// w           e



function isPattern16(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||i==n-1||j==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern16(5)

// ! output.

// * * * * *
//     *
//     *
//     *
// * * * * *

function isPattern17(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(j==0||j==n-1||i==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }
    console.log(res)

}
}
isPattern17(5)

// ! output.

// *       *
// *       *
// * * * * *
// *       *
// *       *


function isPattern18(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i<=Math.floor(n/2)){
            if(i==0||j==0||i==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";
        }
    }else{
        if(j==n-1||i==n-1){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";
        
    }
    }
}
console.log(res)
}
}
isPattern18(5)

// !output.

// * * * * *
// *
// * * * * *  
//         *
// * * * * *



function isPattern19(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i<=Math.floor(n/2)){
            if(i==0||j==Math.floor(n/2)){
            res = res + "*" + " ";
            }
        else{
            res = res + " " + " ";
        }
    }else{
        if(j==0||(i==n-1 && j<=Math.floor(n/2))||j==Math.floor(n/2)){      // j=n-j
            res = res + "*" + " ";
            }
        else{
            res = res + " " + " ";
        }
    }
        }
console.log(res)
    }
}
isPattern19(5)

// !output.

// * * * * *
//     *
//     *
// *   *
// * * *



function isPattern20(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i<=Math.floor(n/2)){
            if(i==0||j==Math.floor(n/2)){
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";

        }
    }else{
        if(j==n-1||(i==n-1 && j>Math.floor(n/2))||j==Math.floor(n/2)){      
            res = res + "*" + " ";
        }
            else{
            res = res + " " + " ";
        
    }
    }
}
console.log(res)

}
}
isPattern20(5)

// !output.

// * * * * *
//     *
//     *
//     *   *
//     * * *