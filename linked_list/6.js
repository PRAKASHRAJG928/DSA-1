

 function romanToInt(str) {
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] == "I") {
      sum = sum + 1;
    } else if (str[i] == "V") {
      sum = sum + 5;
    } else if (str[i] == "L") {
      sum = sum + 50;
    }
  }
  return sum;
};
console.log(romanToInt("LVIII"));
