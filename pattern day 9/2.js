
function isDiamond(n){
    let half = Math.floor(n/2);
    let rem = n-half;
     for(i=0;i<half;i++){
         let row ="";
         for(j=0;j<half-i;j++){
             row = row + " "+" "
         }
         for(k=0;k<(2*i+1);k++){
             row = row + "*"+" "
         }   
     console.log(row)
 
 }
 for(i=0;i<rem;i++){
     let row ="";
 for(j=0;j<i;j++){
     row = row + " "+" "
 }
 for(k=0;k<2*(rem-i)-1;k++){
     row = row + "*"+" "
 }    
 console.log(row) 
 }
 }
 
 isDiamond(7)
 
 // !output
 
 //       * 
 //     * * * 
 //   * * * * *
 // * * * * * * *
 //   * * * * *
 //     * * *
 //       *
 
 
 
 
 
 function isHallowDiamond(n){
     let half = Math.floor(n/2);
    let rem = n-half;
     for(i=0;i<half;i++){
         let row ="";
         for(j=0;j<half-i;j++){
             row = row + " "+" "
         }
         for(k=0;k<(2*i+1);k++){
             if(k==0||k==2*i){
             row = row + "*"+" "
             }else{
                 row = row + " "+" "
             }
         }   
     console.log(row)
 
 }
 for(i=0;i<rem;i++){
     let row ="";
 for(j=0;j<i;j++){
     row = row + " "+" "
 }
 for(k=0;k<2*(rem-i)-1;k++){
     if(k==0||k==2*(rem-i)-2){
         row = row + "*"+" "
         }else{
             row = row + " "+" "
         }
 }    
 console.log(row) 
 }
   
 }
  
 isHallowDiamond(5)
 
//  ! output

//       *
//     *   *
//   *       *
// *           *
//   *       *
//     *   *
//       *
