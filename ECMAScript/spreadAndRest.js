// spread operator with  array

const numbers = [1,2,3,4];
const result = [...numbers,5,6];
console.log(result)


// spread operator with object

const obj1 = {
    name: "arc"
}

const obj2 = {
    ...obj1,
    age: 23
}

console.log(obj2)

// rest parameter

const filter = (...args) => {
    return args
}

 console.log(filter(1,2,3,4))

 const filter2 = (...args) => {
    return args.filter( el => el === 1)
 }

 console.log(filter2(1,2,3))