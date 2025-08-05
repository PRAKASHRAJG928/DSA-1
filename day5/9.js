function fibonacci(n) {
  let sum = 0;
  let first = 0;
  let second = 1;
  let third = 1;
  for (i = 0; i < n; i++) {
    console.log(first);
    sum = first + second + third;
    first = second;
    second = third;     
    third = sum

  }
}
fibonacci(10);
