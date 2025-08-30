const biodata = {
    name:"manisha",
    age:26,
    deg:'B.tech',
    hobb:{
        first:'coding',
        sec:"music"
    }
}
console.log(biodata.hobb.sec)
// console.log(biodata.deg)

//  const{name:nam,age,deg} = biodata;
//  console.log(nam)

// let name, age , deg;
// {name,age,deg} = biodata; // throw an error as beacuse biodata is except {} as a block not object literal 
// ({name,age,deg} = biodata);
// console.log(name) // want to declare the value using object loteral than we need to do in this form

// let {name, age, deg, hobb} = biodata;
// console.log(`my name is ${name} age is ${age} and hobb is ${hobb.first}`)