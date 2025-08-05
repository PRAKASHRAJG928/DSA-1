// function to print all 3 digit palindrom number
// ? method 1
// function isPalindrome(n) {
//     let reverse = 0;
//     let temp = n
//     do {
//       let rem = n % 10;
//       reverse = reverse* 10 + rem;
//       n = Math.floor(n / 10);
//     } while (n > 0);
 
//    return (temp==reverse) ? true : false;

//   }
//   console.log(isPalindrome(121));

//   function print(){
//     for(let i = 100; i<=999;i++){
//         let res = isPalindrome(i)
//         if(res){
//             console.log(i);
//         }
//     }
//   }
//   print()

// ? method 2
let count = 0
for(let i=1;i<=9;i++){
    for(let j=0;j<=9;j++){
        console.log(`${i}${j}${i}`);
        count = count+1
    }
}
console.log(count);