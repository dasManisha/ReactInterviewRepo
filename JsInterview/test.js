//JavaScript String manipulation method
//https://www.geeksforgeeks.org/javascript-string-methods/
//1. slice() method

// let a = "Geeks for Geeks"
// let result1 = a.slice(0,5);
// let result2 = a.slice(6,9);
// let result3 = a.slice(10);
// console.log(result1)
// console.log(result2)
// console.log(result3)

// 2. substring method Define a string variable
// let str = "Mind, Power, Soul";
//  substring method
//o/p ---> power
// let result = str.substring(6,11)
// let finalOut = str.substring(6,)
// console.log(result)

// 3. substr method Define a string variable 'str
// let str = "Mind, Power, Soul"
// let result = str.substr(6,10)
// console.log(result)

// 4. Define a string variable 'str' 
// let str = "Mind, Power, Soul"
// let finalStr = str.replace("Power","Space")
// console.log(finalStr)

// 5.Define a string variable 'str'
// let str = "Mind, Power, Power, Soul";
// let finalStr = str.replaceAll("Power","Space")
// console.log(finalStr)


// 6.Define another string variable 
// let geeks = 'stands-for-GeeksforGeeks';
// let finalStr = geeks.toUpperCase()
// console.log(finalStr)

// 7.Define another string variable 
// let geeks = 'stands-for-GeeksforGeeks';
// let finalStr = geeks.toLowerCase()
// console.log(finalStr)

// 8.concat() Method
// let gfg = 'GFG ';
// let geeks = 'stands for GeeksforGeeks';

// 9.let finalStr = geeks.concat(gfg)
// console.log(finalStr)

//10. Trim() method

// let gfg = 'GFG    ';
// let geeks = 'stands-for-GeeksforGeeks';

// let result = gfg.trim()

// console.log(result.length)
// console.log(gfg.length)

// 11 trimeStart Method
// let str = "Soul  ";
// let result = str.trimStart()
// console.log(result)

// 12 trimeStart Method
// let str = "Soul  ";
// let result = str.trimEnd()
// console.log(result)

function fun(a,b,...c){
  console.log(a,b,c[0])

}

fun("Ronaldo",'neymar','pele','messy','edam','paul')







