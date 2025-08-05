function patternNo01(n){
    let start = 1;
    for(i=0;i<n;i++){
        let res = ""
        for(j=0;j<n;j++){
            res = res + start + " ";
            if(start==1){
                start = 0;
            }else{
                start = 1
            }
        }
        console.log(res)
    }

}
patternNo01(5)

// ! output.

// 1 0 1 0 1 
// 0 1 0 1 0 
// 1 0 1 0 1
// 0 1 0 1 0
// 1 0 1 0 1



