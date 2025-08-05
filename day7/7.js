function convertString(str) {
    let result = "";
    for (let i = 0; i<str.length; i++) {
     let code = str.charCodeAt(i)
     if(code>=65 &&code<=90){
        result = result + str[i].toLowerCase()
     }
     else if(code >=97 && code <=122){
        result = result + str[i].toUpperCase()

     }
     else{
        result= result +str[i]
     }
    }
    return result
  }
  
  console.log(convertString('HeLLo'))