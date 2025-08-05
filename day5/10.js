let n=476;
function max(n){
    let max = 0;
    let arr=[];
    let temp = n;
    let count = countFun(n);
    for (let i = 0; i < count; i++) {
     do{
        let rem = n%10;
        if(max<rem){
            max=rem;
        }
        n=Math.floor(n/10)
     }while(n>0);
     n=temp;
      console.log(n);
     arr.push(max)
    }
    console.log(arr);
}
function countFun(n){
    let count = 0
    do{
        count++
        n=Math.floor(n/10)

    }while(n>0)
return count
}

max(n)