//  given a string return a character which is repeating consecutively maximum number of times.

// function maxConsecutiveRepeatingcharacter() {
//   let str = "ababbccc";
//   let max = -Infinity;
//   let res;
//   for (let i = 0; i < str.length; i++) {
//     let count = 1;
//     let char = str[i];
//     for (let j = i + 1; j < str.length; j++) {
//       if (char == str[j]) {
//         count++;
//       } else {
//         break;
//       }
//     }
//     if (count > max) {
//       max = count;
//       res = char;
//     }
//   }
//   return res;
// }

// console.log(maxConsecutiveRepeatingcharacter());

//  given a string return a character which is repeating consecutively maximum number of times.

function maxConsecutiveRepeatingcharacter() {
  let str = "ababbbccc";
  let max = -Infinity;
  let res;
  let i = 0;
  while (i < str.length) {
    let count = 1;
    let char = str[i];
    for (let j = i + 1; j < str.length; j++) {
      if (char == str[j]) {
        count++;
      } else {
        break;
      }
    }
    if (count > max) {
      max = count;
      res = char;
    }
    i = i + count;
  }
  return res;
}

console.log(maxConsecutiveRepeatingcharacter());

// ! for first accurance
// if (count > max) {
//     max = count;
//     res = char;
//   }
// ! for last accurance(add equal 'to )
// if (count >= max) {
//     max = count;
//     res = char;
//   }