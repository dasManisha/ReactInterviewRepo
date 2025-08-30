//es5
// function x(a,b){
//     return a+b
// }
// console.log(x(1,2));

// function x(a,b){
//     console.log(a*b)
// }
// x(1)

// function x(a,b){
//     console.log(b)
//     console.log(a*b)
// }
// x(1)

// function x(a,b){
//     b= (typeof b !== "undefined") ? b:3
//     console.log(a*b)

// }
// x(2)

//es6
const mult = (a,b=5) =>{
    return a*b
}
console.log(mult(3))
