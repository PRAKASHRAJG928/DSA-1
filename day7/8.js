function capitalLetters(str) {
  let res = "";
  for (let i = 0; i < str.length; i++) {
    let code = str.charCodeAt(i);
    if (code >= 65 && code <= 90) {
        res = res + str[i]
    }
  }
  return res
}

console.log(capitalLetters("HeLLo"))