//Chaining: Promises can be easily chained together using.then() allowing you to sequence asynchronous operations.This is often reffered to as "promise chaining"

function getEvenNumber(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(value % 2 == 0){
                resolve(value);

            }else {
                reject(new Error("Value is not even number"))
            }

        },delay)
    })
}

//Promise chain:

getEvenNumber(4, 1000)
  .then(result => {
    console.log("start 1: getting the result with even number", result)
    return getEvenNumber(3, 2000)
  })
  .then(result => {
    console.log("start 2: getting the result with even number", result)
  })
  .catch(error  => {
    console.error("promise chain error:", error)
  })