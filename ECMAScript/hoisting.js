// a variable can be used before it has been declared
// Hoisting applies to both variables and functions,
//but it works differently for each of them

// Hoisting will not work with curly brackets
// Hoisting will not work with arrow function & variable function

// x = 10;
// console.log(x);
// var x;    // if we dont write anything it will take var as bydefault

// sum(10,20) // call
// function sum(a,b){ //declare
//     console.log(a+b)
// }

// sum(10,20) // call
// var sum = function sum(a,b){ //declare
//     console.log(a+b)
// }

var sum = (a,b) => a+b;
console.log(sum(2,4))