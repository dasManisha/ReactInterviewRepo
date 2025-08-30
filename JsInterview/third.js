//how to find the duplicate elements in a give array?

// const numbers = [1, 2, 3, 2, 4, 5, 5, 6];

// const duplicates = numbers.filter((item, index) => index !== numbers.indexOf(item));

// console.log(duplicates);

const array = [1,2,3,4,2,5,1]
const unique = Array.from(new Set(array))
console.log(unique)


 const numbers = [1, 2, 3, 2, 4, 5, 5, 6];
//print ht unique number
const resultendArr = numbers.filter((item,index) =>numbers.indexOf(item) === numbers.lastIndexOf(item))
console.log(resultendArr)

// o/p-[ 1, 3, 4, 6 ]