//es6 strings Method is a case sensitive
let name = "manisha"
let sname = "das"

console.log(`${name}`.startsWith("m"));   // o/p - true, startsWith("M") - false
console.log(`${name}`.endsWith("a"));
console.log(`${name}`.includes("m"));
console.log(`${name}`.includes("ani"))
console.log(`${name} ${sname}`.repeat(8))

const fname = `${name}`;
const lname = `${sname}`

console.log(fname.startsWith("m"));
console.log(fname.endsWith("a"));
console.log(fname.includes("m"));
console.log(fname.includes("ani"))
console.log( fname.repeat(8))

//  
//  const result = Array(8).fill(fname).join(" ")
//  console.log(result)

// o/p= "manisha manisha manisha manisha manisha manisha manisha manisha"

