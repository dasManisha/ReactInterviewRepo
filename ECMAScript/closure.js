// lexical scope: when an inner function can access variable to its outer scope 
// clouse :whwn an inner function can access var  to its outer scope at the execution time

// function hello() {
//     var a =10;
//     function greeding() {
//         return a
//     }

//     return greeding();
// }

// console.log(hello())

// function hello() {
//     var a = 10;
//     function greed(){
//         return a
//     }
//     return greed
// }

// var inner = hello();
// console.log(inner())


//simple example: 

function x(){
    var a = 7;
    function y(){
   console.log(a)
    }
    return y
}

var z = x()
console.log(z)   // o/p : [Function: y]

z() // o/p : 7