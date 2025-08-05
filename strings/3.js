// given a string representing multiple user records in a specific format. Each record consisting of comma seprated key value pairs and indivigual records are seprated by semi colan, the keys in each records include name, age, and marks.But exact order and presence of these keys may vary accros the records.
// Your task is to implement a function that takes 2 inputs
// 1. a string containing a user records
// 2. a target user name.
// the function should return marks or age of the user curresponding to the given name. If the user not foundreturn a message indicating that user doesnot exist.

let record = "name:darshan,age:30,marks:70;age:20,marks:80,name:jai; ";
function findUser() {
  let target = 'jai'
  let arr = [];
  let obj = record.split(";");
  obj.pop();
  for (let i = 0; i < obj.length; i++) {
    let entries = obj[i].split(",");
    let object = {};
    for (let j = 0; j < entries.length; j++) {
      let [key, value] = entries[j].split(":");
      object[key] = value;
    }
    arr.push(object);
  }
 let res = arr.find((ele)=>{
    return ele.name==target
  })
  if(res){
    console.log(res.age)
  }
  else{
    console.log('no user found')
  }
}
findUser(record, "jai")

