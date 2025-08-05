// ! write a function to return the last word in a given string

function demo(str) {
  let length = 0;
  for (let i = str.length - 1; i >=0; i--) {
    if (str[i] == " ") {
      break;
    } else {
      length++;
    }
  }
  let  start = str.length - length;
  let  end = str.length-1;
  return str.slice(start,end+1)
   
}
let res = demo("the sky is blue");
console.log(res);




