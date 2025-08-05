// function to swap 2 numbers with and without temp variables(with and without temp)

let a = 10
let b= 20

function swap(a, b) {
  //   let x = a;
  //   a = b;
  //   b = x;
  //   console.log(a,b);

  [b, a] = [a, b];
  console.log(a, b);
}
swap(1, 2);
