    // create our own promises
   // consumer

   const cart = ["shoes", "pants", "kurta"]

    createorder(cart) // orderId - create oder api this is an async function which takes cart
   .then(function() {
        console.log(orderId)
        return orderId;  
        //proceedToPayment(orderId)   // this is a consumer part
    })
    .catch(function(err) {
        console.log(err.message)   // this catch method will handle the error for it stop function and so on
    })
    .then(function (orderId) {
        return proceeToPayment(orderId);
    }) 
    .catch(function(err) {
        console.log(err.message) // catch will handle all the errors on the top of it
    })   
    .then(function (paymentInfo) {
        return paymentInfo(orderId);
    })  
    .catch(function(err) {
        console.log(err.message)
    }).then(function (orderId) {
        return paymentInfo(orderId);
    })  
    // promise object can also be attached with a failure call back function
            // handleing errro grancefully

            //id we place  catch at the last will handle errors for all the top of the chain

    
            // producer

    function createorder(cart) {    //this createOrder will return a promise
        const pr = new Promise(function (resolve, reject){    //create a promise
            // createorder
            // validateCart
            // orderId
            
            if(!validateCard(cart)) {
                const err = new Error("Cart is not valid");
                reject(err);
             }

             //logic for createorder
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

    function proceeToPayment(orderId){
        return new Promise (function(resolve, reject) {
            resolve("payment successful")
        })
    }

    function validateCard(cart) {
        // return true;
        return false;
    }


    /******* Note ***********/
 