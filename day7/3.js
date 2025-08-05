let str = 'Welcome To Jsp'
let length = str.length
for(i=0;i<length;i++)
{
    let code = str.charCodeAt(i)
    if(code>=65 && code <= 90){
        console.log(str[i])
    }
}
