function repeatStringNumTimes(str, num) {
  let newStr = "";
  if (num <= 0) {
    return "";
  } 

  for(let i = 0; i < num; i++) {
    newStr += str;
  }
  return newStr;
} 

console.log(repeatStringNumTimes("abc", 2))
console.log(repeatStringNumTimes("abc", -2))
console.log(repeatStringNumTimes("abc", 0))
console.log(repeatStringNumTimes("abc", 1))
console.log(repeatStringNumTimes("*", 5))
