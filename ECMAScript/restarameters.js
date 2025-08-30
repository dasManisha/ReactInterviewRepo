//es5
// function sum(a,b,c,d,e){
//     console.log(a+b+c+d+e)
// }
// sum(1,2,3,4,5)

//es6
// function sum(...input){
//    console.log(input)
//    console.log(...input)
//    let temp=0;
//    for(let i of input){
//     temp += i 
//     console.log(temp)
//    }
// }
// sum(1,2,3,4)

//rest with function and other arguement
// function fun(a,b,...c){
//     console.log(`${a} ${b}`)
//     console.log(c)
//     console.log(c[0])
//     console.log(c.length)
//     console.log(c.indexOf('paul'))

// }
// fun("Ronaldo",'neymar','pele','messy','edam','paul')

// let arr = [1,2,3]
// let arr1 = [...arr,4,5,6]  // spread operator
// console.log(arr1)

// const obj1 = {
// name: "1",
// name1: "2"
// }

// const obj2 = {
// ...obj1,
// sname:'das'
// }
// console.log(obj2)

// function sum(b,...a){  // rest parameters
// console.log(b,a)
// }
// sum(1,2,3)

//spread operator -> expand aarray pr object literals
// Rest parameter / operator -> function to get all the paraeters or may be rest of the parameters