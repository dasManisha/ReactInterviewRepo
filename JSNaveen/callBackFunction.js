//callback function
//asunc call/task -- once this task is completed -- then only callback function will be call


//basic callback :

function greet(name, callback){
    console.log('hello' + name) // normal/sync step /task , could be async call/api
    callback()
}

//callback function

function welcome(){
    console.log('welcome !!!!')
}
greet('Naveen', welcome)


//1.callback with async function

function printInfo(name, callback){
    //async function/task/step
    setTimeout (function(){
        console.log("printing info for" + name)
        callback("plz call me back...")
    },5000);
    //delay of 5000ms/5sec
}

//callback
function displayMessage(mesg){
    console.log(mesg)
}

printInfo("Lisa", displayMessage)

//2

function fetchUserData(userId, callback){
    setTimeout(function(){
        const users = {
            1: {id:1, name:"Naveen"},
            2: {id: 2, name: "Tom"}
        }

        const user = users[userId]
        if(user){
            callback(null,user);
        }else{
            callback("User not found..", null)
        }
    }, 2000) // simulationg a delay of 1 second
}

//callback function

function handleUserData(error, user){
    if(error){
        console.error("Error:" , error)
    }else{
        console.log("user:" , user)
    }
}

fetchUserData(1, handleUserData)