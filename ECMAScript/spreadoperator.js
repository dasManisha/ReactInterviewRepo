//es5 
// function sum(a,b,c){
// console.log(a+b+c)
// }
// sum(1,2,3)

function sum(a,b,c){
    console.log(a+b+c)

}
let arr = [3,4,5] //destracting the value from arr by using spread operator
sum(...arr)
// sum.apply(null,arr // we arite like this in es5)

// replace Concat()
let arr1 = [1,2,3]
let arr2 = [4,5,6]
let arr3 = [7,8,9]

//arr1 = arr1.concat(arr2) //es5
arr1 = [...arr1,...arr2,...arr3]
console.log(arr1)

// replace copy()
let arrc1 = [1,2,3]
// let arrc2 = arrc1
// console.log(arrc2)
// arrc2.push(4,5)
// console.log(arrc2)

let arrc3 = [6,7,8]
let arrc2 = [...arrc1,4,5,...arrc3,9]
console.log(arrc2)
console.log(arrc3) //arrc1