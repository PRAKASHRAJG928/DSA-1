function triangleThreeloops(n){
    for(i=0;i<n;i++){
        let row = ""
        for(j=0;j<n-i;j++){
            row = row + " "+" ";   
        }
        for(k=0;k<n;k++){
            row = row + "*"+" ";   

        }
    console.log(row)

    }
}
triangleThreeloops(3)

// ! output.

//       * * * 
//     * * * 
//   * * *