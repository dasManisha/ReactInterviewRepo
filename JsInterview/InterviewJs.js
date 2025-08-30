/* let a;
const b;
b = 5;
a = 10;
console.log(a);  //10
console.log(b);  // error */

(function() {
    var  a = b = 3;
 })();
 console.log(b);
 console.log(a);
 
 
 
 console.log(a)
 var a = 10
 
 function test(){
 console.log(a)
 var a = 20;
 console.log(a)
 
 }
 test()
 
 /* 1.
 var a = 10
  a = 20
  console.log(a)
  
 
  let b = 10
     b = 30;
     console.log(b)
     
     const c = 10;
           c = 20
           console.log(c)  */



// 2. console.log(1)
// event loop

// setTimeout(() => {
//     console.log(2)
// },0)

// let promise = new Promise(function(){
//     setTimeout(() => {
//     console.log(3)
// },0)
// })
// console.log(4)

// let promiseCode = new Promise(function(resolve, reject){
//  resolve(console.log(5))
// })




// 1 2 4 3 5
// event loop

// 3. for(i=0; i<3; i++) (
//   setTimeout(()=> console.log(i))
// )

// class JuteModule extend Compoent{
//     constructor(){
//         state{
//             name:"",
//             age:"",
//             phone:""
//         }
//     }
// }

// this.state.name


// 4. function Person(name) {
//    this.name = name;
   
//  }
 
//  const person = new Person('Bob');
//  console.log(person)

// this.keyWord in javaScript
 
 
 
 
 
 
 
     