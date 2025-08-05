function insertingSymbols() {
  let str = "9964724";
  let res=str[0];
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    for (let j = i + 1; j < str.length; j++) {
      if ((char % 2 == 0) && (str[j] % 2 == 0)) {
        res = res + "*" + str[j];
      }else if ((char % 2 == 1) && (str[j] % 2 == 1))  {
        res = res + "-" + str[j];
      }else{
        res = res+ str[j];
      }
      break
    }
  }
  return res;
}
console.log(insertingSymbols());



// function insertingSymbols() {
//   let str = "9964724";
//   let res = str[0];
//   for (let i = 1; i < str.length; i++) {
//     if (str[i] % 2 == 0 && str[i-1] % 2 == 0) {
//       res = res + "*" + str[i];
//     } else if (str[i] % 2 !== 0 && str[i-1] % 2 !== 0) {
//       res = res + "-" + str[i];
//     } else {
//       res = res + str[i];
//     }
//   }
//   return res;
// }
// console.log(insertingSymbols());
