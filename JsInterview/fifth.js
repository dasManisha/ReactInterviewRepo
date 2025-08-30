//how to check if a given number is an integer or not
const validateNumber = 10.2;
console.log(isNaN(validateNumber));

// 6th question Explain the difference between Object.freeze() vs const

// "use strict"
// const month = 'july'
// month = 'april'
// console.log(month)

let person = {
  name: "arc ",
};
Object.freeze(person);
person.name = "hello";
console.log(person);

//7th question how to sort a number in array

const unsortArr = [10, 4, 29, 34, 63, 2, 8];
const sortedArr = unsortArr.sort((a, b) => {
  return a - b;
});
console.log(sortedArr);

// 8th qeustion How to sort a given array of strings
const sortString = ["jan", "feb", "march", "april", "may"];
console.log(sortString.sort());

// 9th how to find unique values in an array

const arr = [1, 2, 4, 2, 5, 6, 4];
const uniqueValues = arr.filter((ele, index, arr) => arr.indexOf(ele) == index);
console.log(uniqueValues);

//10th how to find unique values from an array in sorted order
const ids = [1, 2, 4, 2, 5, 6, 4];
const newids = ids.filter((ele, index, arr) => arr.indexOf(ele) == index);
newids.sort((a, b) => {
  return a - b;
});
console.log(newids);

// 11th how to find maximum value in a numbered array

const numberArr = [1, 5, 7, 2, 8, 199, 3, 5, 1];
function findMaxValue(arr) {
  return arr.reduce(function (prev, curr) {
    return prev > curr ? prev : curr;
  });
  
}
findMaxValue(numberArr);
// originconst numberArr = [1, 5, 7, 2, 8, 199, 3, 5, 1];
// const result = Math.min(...numberArr)
// console.log(result)
// console.log(findMaxValue(numberArr))

// const numberArr = [1,5,7,2,8,199,3,5,1];
// const max = numberArr.reduce((prev,cur)=>{
//           return prev>cur ? prev : cur
// })
// console.log(max)

//12th how to find minimu m value ina anuber
const studentids = [10, 5, 7, 8, 13, 43];
function findMinimun(arr) {
  return arr.reduce(function (p, v) {
    return p < v ? p : v;
  });
}
console.log(findMinimun(studentids));

//13th how to find the average of the numbers in the numbered array
const student = [59, 32, 21, 1, 65];
const totalcount = student.reduce((a, b) => a + b, 0);
const arrLength = student.length;
console.log(totalcount / arrLength);

//14th how can you uppercase the first character in a string array

const days = ["sun", "mon", "tues"];
let updateDays = [];
for (let day of days) {
  day = day.charAt(0).toUpperCase() + day.substring(1);
  updateDays.push(day);
}
console.log(updateDays);

//15th how to make sentence out of a given array
const element = ["welcome", "to", "the", "fucking", "world"];
const output = element.join(" ");
console.log(output);

//16th how to check if an array contain any element of another array

const studentis = [1, 2, 34, 5, 67, 8];
const passedids = [1, 2, 3];
let result = studentis.some((ele) => passedids.includes(ele));
console.log(result);

//17th given two string .how can we check if the string are anagram or not

const string1 = "Mary";
const string2 = "Army";

function checkAnagram(string1, string2) {
  var a = string1.toLowerCase();
  var b = string2.toLowerCase();

  a = a.split("").sort().join("");
  b = b.split("").sort().join("");

  return a === b;
}
console.log(checkAnagram(string1, string2));

// how can you extract a few fields from the given JSON object and form a new array

const input = {
  students: [
    {
      name: "arc",
      id: 10,
      email: "",
    },
    {
      name: "ab",
      id: 10,
      email: "",
    },
  ],
};
const op = input.students.map(function (item) {
  return item.name;
});
console.log(op);

// reverse string
let str = "string";
let strNew = "";
console.log(str.length);

for (let i = str.length - 1; i >= 0; i--) {
  strNew = strNew + str[i];
  
}
console.log(strNew);

// find the sum in an array

function findNum(arr,sum){
  for(let i=0; i<arr.length; i++){
  var ans = sum - arr[i]
  if(arr.includes(ans)){
 return [arr[i],ans]
  }
  }
  }
  var listOfArr = [1,2,3,4]
 var sum = 6
 
  console.log(findNum(listOfArr,sum))

// given 
// let arr = [
//   ['a','b','c'],
//   ['d','e','f'],
//   ['g','h','i']
// ]
// let newArr = []
// for(let i=0; i<arr.length;i++){
//   newArr = [...newArr ,... arr[i]]
// }
// console.log(newArr)



// var str1 = 'Hello'
// var str2 = 'Owl end lion'


// const newStr = str1.split("")
// const newStr2 = str2.split("")

// const result = newStr.some((ele) => str1.includes(ele))
// console.log(result)


// i/p= "This is a sample string" o/p= "string sample a is this"

// const inputStrings = "this is a string"
// const splitedString = inputStrings.split(" ")
// const reversedWords = splitedString.reverse()
// const convertArryToString = reversedWords.join(" ")
// console.log(convertArryToString)


// i/p: this is a string sample  o/p:string sample a is this

// function reverseWords(str) {
//   // Split the string into an array of words
//   var words = str.split(" ");

//   // Reverse the array of words
//   var reversedWords = words.reverse();

//   // Join the reversed words back into a string
//   var reversedString = reversedWords.join(" ");

//   return reversedString;
// }

// Example usage
// var inputString = "this is a sample string";
// var reversedString = reverseWords(inputString);
// console.log(reversedString);