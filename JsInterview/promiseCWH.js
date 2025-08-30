//Promises - resolve,reject,pending

// function func1(){
//     return new Promise(function(resolve,reject){
//         setTimeout(()=>{
//          const error = true;
//          if(!error){
//             console.log("promise is resolve")
//             resolve()
//          }
//          else{
//             console.log("sorry bro nhi ho paya")
//             reject()
//          }

//     },2000)
//     })
// }
// func1().then(function(){
//     console.log("bhai resolve")
// }).catch(function(){
//     console.log("not resolve")
// })

//async wait wit promises

console.log("this is tutorial 43");
 async function harry(){
    console.log("Inside harry function")
    const response = await fetch('https://api.github.com/users/defunkt')
    console.log('before rsponse')
    const users = await response.json();
    console.log('users resolved')
    return users
 }
 console.log("before calling harry");
 let a = harry();
 console.log("After calling harry");
 console.log(a);
 a.then(data => console.log(data))
 console.log("last time of this js file");