// function to check wheteher a given number is amstrong number or not
//  it is the number which is equal to the sum of its own digits raised to the power of the number of degits.

function count(n){
    let count = 0
    do{
        count++
        n=Math.floor(n/10)

    }while(n>0)
return count
}

function amstrongNum(n){
    let amstrong = 0
    let temp = n
    let power = count(n)
    do{a
        let rem= n%10
        let value = rem**power
        amstrong = amstrong+value
        n = Math.floor(n/10)
    }while(n>0)
    return amstrong==temp 
}
console.log(amstrongNum(153));
