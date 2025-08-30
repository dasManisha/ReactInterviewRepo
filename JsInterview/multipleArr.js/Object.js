/**
 * o/p: [{
  Alpha: "g",
  Beta: "g"
}, {
  Alpha: "f",
  Beta: "f"
}, {
  Alpha: "g",
  Beta: "g"
}, {
  Alpha: "g",
  Beta: "g"
}]

 */

var array = [
  {
    Alpha: "g",
  },
  {
    Alpha: "f",
  },
  {
    Alpha: "g",
  },
  {
    Alpha: "g",
  },
];

const result1 = array.map((item) => {
  return {
    Alpha: item.Alpha,
    Beta: item.Alpha,
  };
});

console.log(result1);

/**
     * o/p: [{
  Alpha: "g"
}, {
  Alpha: "g"
}, {
  Alpha: "g"
}]
     */

var array = [
    {
      Alpha: "g",
    },
    {
      Alpha: "f",
    },
    {
      Alpha: "g",
    },
    {
      Alpha: "g",
    },
  ];
  
  const result2 = arr.filter((item) => {
    return item.Alpha === 'g'
        
})
console.log(result2)


// manipulation of object : add a value and key
  // o/p: {
  //   age: "23",
  //   name: "arr"
  // }

const obj = {
  name: "arr"
  }
  
  key = "age";
  value = "23"
  
  obj[key] = value
  
  console.log(obj)  
  


  // const obj = {}; // Create an empty object
 // obj.key = 'value'; // Add a key 'key' with the value 'value'

 // console.log(obj); // Output: { key: 'value' }


 // access key only in object

// var data = {"prevExists":false,"pubKey":"b5","ID":"5f1"}
// console.log(Object.keys(data));