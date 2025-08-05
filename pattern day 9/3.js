function isDiamond(n){
    
     for(i=0;i<n;i++){
         let row ="";
         for(j=0;j<(n-i-1);j++){
             row = row + " "+" "
         }
         for(k=0;k<((2*i)+1);k++){
            if(k==0||k==2*i||i==Math.floor(n/2)){
             row = row + "*"+" "
            }
            else{
             row = row + " "+" "
            }
        }   
     console.log(row)
 }
 }
 
 isDiamond(6)

// ! output.

//           * 
//         *   * 
//       *       *
//     * * * * * * *
//   *               *
// *                   *

 
