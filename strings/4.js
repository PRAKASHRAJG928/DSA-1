// // given a string representing multiple user records in a specific format. Each record consisting of comma seprated key value pairs and indivigual records are seprated by semi colan, the keys in each records include name, age, and marks.But exact order and presence of these keys may vary accros the records.
// Your task is to implement a function that takes 2 inputs
// 1. a string containing a user records
// 2. a target user name.
// the function should return marks or age of the user curresponding to the given name. If the user not foundreturn a message indicating that user doesnot exist.

let record =
  "name:darshan,age:30,marks:{kan:98,eng:90,maths:95};name:jai,age:20,marks:{history:95,economics:90}; ";
function findUser(record, target) {
  let users = [];
  let object = record.split(";");
  object.pop();
//   console.log(object)
  for (let i = 0; i < object.length; i++) {
    let user = {};
    let [obj, nestObj] = object[i].split("marks:");
    let normalEntries = obj.split(",");
    normalEntries.pop();
    // console.log(normalEntries)
    for (let j = 0; j < normalEntries.length; j++) {
      let [key, value] = normalEntries[j].split(":");
      user[key] = value;
    }
    nestObj = nestObj.slice(1, nestObj.length - 1);

    let marks = {};
    let marks_entries = nestObj.split(",");
    // console.log(marks_entries);

    for (let j = 0; j < marks_entries.length; j++) {
      let [key, value] = marks_entries[j].split(":");
      marks[key] = value;
    }
    user.marks = marks;
    users.push(user);
  }
//   console.log(users)
  let res = users.find((ele)=>ele.name==target)
  if(res){
    let subject = Object.keys(res.marks).length
    let sum = 0 ;
    for(let key in res.marks){
        sum = sum + Number(res.marks[key])
    }
    let average =sum/subject
    console.log(average.toFixed(2))
  }
  else{
   console.log('not found')
  }
}
findUser(record, "jai")
