// const cart = ["shoes", "pants", "kurta"];

// // Consumer end now

// createOrder (cart, function (orderId) {
//     proceedToPayment(orderId, function (paymentInfo) {
//         showOrderSumarry(paymentInfo, function () {
//             updateWalletBalance();
//         });
//     });
// }); //Before 

// createOrder(cart)
//    .then((orderId) => proceedToPayment(orderId))
//    .then((paymentInfo) => showOrderSumarry(paymentInfo))
//    .then((paymentInfo => updateWalletBalance(paymentInfo))) //After



   // create our own promises
  

   const cart = ["shoes", "pants", "kurta"]

   const promise = createorder(cart); // orderId - create oder api this is an async function which takes cart
   
   promise.then(function() {
        console.log(orderId)  
        //proceedToPayment(orderId)   // this is a consumer part

    })
    .catch (function (err) {
        console.log(err.message)
    })      // promise object can also be attached with a failure call back function
            // handleing errro grancefully

    
 // producer end now
    function createorder(cart) {    //this createOrder will return a promise
        const pr = new Promise(function (resolve, reject){    //create a promise
             if(!validateCard(cart)) {
                const err = new Error("Cart is not valid");
                reject(err);
             }

             const orderId = "12345"
             if(orderId) {
                // resolve(orderId)
                setTimeout(function() {
                    resolve(orderId);
                }, 5000
                )
             }
        })      
        return pr                  // return a promise
    }

    function validateCard(cart) {
        // return true;
        return false;
    }


 
