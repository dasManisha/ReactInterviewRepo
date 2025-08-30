// let obj = {
//   name: "peter",
// };
// let user = obj;
// user.name = "bruce";

// console.warn(obj); //object is copy by refernce of the memory means a memory location
//  object is copied by 2 ways one is by value another is my reference

// obj = "same" //1092837hhf2m1
// user = obj // memory i copied not the value bcz it is object

// let x = "manisha"
// let y = x
// y = 'sidhu'
// console.log(x) // in case of variable the value is copied not the memory location

/**
 * when we tried to copy a variable a value is copied
 * and when we try to copy the object its reference is copied means memory location
 */

// the changes is reflected in the object in the main object which we dont want inorder to overcome this
// we have shallow copy - value is copied not the memory location

// let obj = {
//     name: "peter",
//   };
//   //let user = Object.assign({},obj);  // we can do shallow copy in 2 way-
//   1.method - {} blank obj,obj   - memory location will not copy only the value will get copied
//   let user = {...obj}                //2.method - obj destracture
//   user.name = "bruce";

//   console.warn('object is :',obj);
//   console.warn('user is :',user);

// let obj = {
//     name: 'peter',
//     address:{
//         city: 'Noida',
//         state: 'up'
//     }

// }
// let user = {...obj}   // limitation of shallow copy it is only applicable at the first level of the object
// user.address.city='Gurgaon' // inorder to over come we have deep copy
// console.log('object is :',obj)

//Deep copy

// let obj = {
//     name: 'peter',
//     address:{
//         city: 'Noida',
//         state: 'up'
//     },
//     getData: function(){
//         return "all data is here"
//     }

// }
// let user =JSON.parse(JSON.stringify(obj))

//1.method
// limitation when it assign to another object the function and data is not copied the data will show but not work as actual date
// no solution in js except using a manual copy a data using for loop
// or using a lodash libray in js lodash cdn
// deep copy will not work when there is a function or date

// user.address.city='Gurgaon'
// console.log('object is :',obj)
// console.log('user is :',user)

//lodash cdn
let obj = {
  name: "peter",
  address: {
    city: "Noida",
    state: "up",
  },
  getData: function () {
    return "all data is here";
  },
};
let user = _.cloneDeep(obj);
user.address.city = "Gurgaon";
console.log("object is :", obj);
console.log("user is :", user);

//intterview ques

// when we copy a object and assign it into object then only memory is
// copied not the value

// difference between shallow copy and deep copy
// In shallow copy a main object is copied
// In deep copy a nested object is also coiped

//what actual occured in shallow and deep copy :  value is copied instead of memy location
