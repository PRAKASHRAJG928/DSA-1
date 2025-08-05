// recursion function to check the given string is palendrome or not

let str = "pop";

function isPalendrome(str, i, j) {
  if (i >= j) {
    return true;
  }
  if(str[i]!==str[j]){
    return false
  }
  return isPalendrome(str,++i,--j)
}
console.log(isPalendrome(str, 0, str.length-1));
