//In JavaScript the promises are a way to handle asynchronous operations in a more organized and readable manner
//They providr a cleaner syntax for dealing with asynchronous code compared to traditional callback-based approaches

//Promises are widely used for tasks like making network requests, reading/wrinting files and other operations that dont block the main thread

// A promise -represents a value that may not be available yet but will bre resolved at some point in the future

// It can be in one of the three states:  pending , fullfilled or rejected.

// Once a promises is fullfilled or rejected , it's considered settled and its state cannot change

// Note : Pending ---with a value resolved and rejected it with a reason

// Asynchronous Operations: Promises are way to handle asynchronous operations in Js . They provide a structure for managing and chaining asynchronous tasks.

// States: promises have three states: pending , fullfilled , and rejected . They start in the pending state and transition to either fullfilled(if the operation succeeds) or rejected (if it fails)

// Callbacks : Promises use.then() and .catch() method to specify callbacks for when the promises is fullfilled or rejected. This provides a more structured and readeable code flow

//example: Promises is basically a class in js and we are creating a constructor of the class or instance of the class and its taking two paramter two function parameters resolve and reject and storing in some variable my promises that we have created

const myPromise = new Promise((resolve, reject) => {
  //Asynchronous operation
  //If successful , call 'resolve' with the resule
  //If an error occurs, call 'reject' with the error
});

myPromise
  .then((result) => {
    //Handle the fullfilled promise
    // then method will get the result and handle the fullfilled promise
  })
  .catch((error) => {
    //handle the rejected promise
  });

//Chaining: Promises can be easily chained together using.then() allowing you to sequence asynchronous operations.This is often reffered to as "promise chaining"

//Error handling : Promises have build-in error handling via the .catch() method making it easy to handle and propagate errors in asynchronous code

const randomNumberPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const randomvalue = Math.random();
    if (randomvalue > 0.5) {
      resolve(randomValue);
    } else {
      reject(new Error("value is too small"));
    }
  }, 2000); //delay of 2 secs
});

randomNumberPromise
  .then((result) => {
    console.log("promise is fulfilled with value:", result);
  })
  .catch((error) => {
    console.log("promise is rejected with value:", resulr);
  });
