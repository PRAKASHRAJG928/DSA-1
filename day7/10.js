function firstRerpeatingChatr(str) {
  for (let i = 0; i < str.length; i++) {
    let ch = str[i];
    for (let j = i+1; j < str.length; j++) {
      if (str[j] == ch) {
        return ch;
      }
    }
  }
  return -1;
}
console.log(firstRerpeatingChatr("abaa"));
