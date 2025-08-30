// es5 (Anonymous dunction- a function which doesn't have any name name associate to its)

// var sum = function(){
//     var a = 'manisha';
//     var b = ' das';
//     return a+b;
// }
// console.log(sum())

// es6
// const sum = () =>{
//     var a = 'manisha';
//     var b = ' das';
//     return a+b;
// }
// console.log(sum())

// let a = 9;
// let b = 1;
// const sum =() =>{
//     return a+b;
// }
// console.log(sum())

let c = 3;
const sum = (a,b)=> a+b+c

console.log(sum(1,2));