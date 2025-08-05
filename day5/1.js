// function to check if a number is palendrome or not

function isPalindrome(n) {
    let reverse = 0;
    let temp = n
    do {
      let rem = n % 10;
      reverse = reverse* 10 + rem;
      n = Math.floor(n / 10);
    } while (n > 0);
 
   return (temp==reverse) ? true : false;

  }
  console.log(isPalindrome(121));

