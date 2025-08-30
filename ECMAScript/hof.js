//HOF - takes a function as a parameter and also return a function
//First class function - function are treated as object and  can store them as a variable , pass them as a arguement and return them as a function
// function test(){
//     return 2+1;
//     }
//     function hello(x){
//     console.log(x)
//     let data = function(){
//     return "hof"
//     }
//     return data
//     }
//     hello(test)
    /* console.log(test()) */ 

   // map function
    // let data = [1,3,4,5]
    // let result = data.map((item)=>{
    //     return item *2
    // })
    // console.log(result)

    // custom function
    // let data = 10;
    // Number.prototype.customFun = function(x){
    //     //x(this)
    //     //console.log()
    //     return x(this)
    // }
    // let result = data.customFun((x)=> x/10)
    // console.log(result)

    let data2 = [2,4,5,6]
    Array.prototype.customMap = function(x){
        const result = []
        for(let i =0; i<this.length;i++){
            result.push(x(this[i]))
        }
        return result
    }
    let output = data2.customMap((item)=> item*2)
    console.log(output)


    // higher order function example

//     function outer(){
//         function inner(){
//             console.log("inner")
//         }
//         return inner
//     }

// let result    = outer()
// result()