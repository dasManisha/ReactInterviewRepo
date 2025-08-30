//1.toString()
// convert array to string
// let names = ['Danny', 'Joe','Sarah','Molly']

// let stringNames = names.toString()

console.log(stringNames);

//2.join()
// let names = ['Danny', 'Joe','Sarah','Molly']

// let stringNames = names.join(' and ')

// console.log(stringNames)

//3.concat()

// let names = ['Danny', 'Joe','Sarah','Molly']
// let names2 = ['john', 'tome']
// let names3 = ['Delia' , 'Smith']

// let stringNames = names.concat(names2,names3)

// console.log(stringNames)

//4.splice

let names = ["Danny", "Joe", "Sarah", "Molly"];
// let namesCopy = [...names]

// namesCopy.splice(1,1)
// console.log(namesCopy)

// names.splice(1,2,"Bill","Bob")
console.log(names);

//5.slice

let slice = names.slice(1);
console.log(names);
console.log(slice);

//6.indexof
// // The indexOf () method returns the position of the first occurrence of a value in a string
let names = ["Danny", "Joe", "Sarah", "Molly"];
let names = ["Danny", "Joe", "Sarah", "Molly"];
let index = names.indexOf();
console.log(index);

// 7.lastIndexOf
// The lastIndexOf () method returns the index (position) of the last occurrence of a specified value in a string
let index = names.lastIndexOf();
console.log(index);

//8.flat()

let nums = [1, 2, 3, [4, 5, [6, 7]]];
let flat = nums.flat(2);
console.log(flat);

//9.forEach
// let names  = ['Danny', 'Joe','Sarah','Molly']

// let count = 0;
// names.forEach((n) => {
// count++
// })
// console.log(count)

for (let i = 0; i < names.length; i++) {
  console.log(names[i]);
}

// .some()
// The some() method checks if any array elements pass a test (provided as a callback function).

let nums = [1, 2, 3, 4, 5, 6];
let nums = [1, 10, 1, 3, 4, 5, 6];
let isGreaterThans5 = nums.some((n) => 6);
console.log(isGreaterThans5);

//.every
// The every() method executes a function for each array element.

// The every() method returns true if the function returns true for all elements

// let nums = [1,2,3,4,5,6]

// let isGreaterThans5 = nums.every((n) => n > 0)
// console.log(isGreaterThans5)

//.find
// The find() method returns the first element in the provided array that satisfies the provided testing function. If no values satisfy the testing function, undefined is returned
let stock = [
  { item: "ketchup", quantity: 32 },
  { item: "mayo", quantity: 9 },
  { item: "hot sauce", quantity: 12 },
];

let mayo = stock.findIndex((s) => s.item === "mayo");

console.log(mayo);

//sortS
