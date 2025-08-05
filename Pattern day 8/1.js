function isPattern(n){
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            if(i==0||j==0||i==n-1||j==n-1){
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

// * * * * * 
// *       * 
// *       *
// *       *
// * * * * *