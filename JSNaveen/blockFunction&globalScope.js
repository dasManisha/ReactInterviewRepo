


let a = 20   //a variable declared in a global scope

if(a==20){
    let b = 30;  // a variable declared in a block scope
    let c= 40;

    console.log(a);
    console.log(b);
    console.log(c)
}
console.log(a);  //a variable declared in a global scope can access any where
console.log(b); // a variable declared in a block scope can only access inside the block scope
console.log(c);


function fn(){
    let p = 20;
    const q = 30
}
fn()
console.log(p)


// function scope

var x = 20;
if(1===1){
    console.log(x);
    var y = 30;
    console.log(y)
}
console.log(y)


function fn() {
    var p = 50;
}

fn();
console.log(p)