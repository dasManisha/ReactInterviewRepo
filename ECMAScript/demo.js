const obj1 = {
    name:'manisha',
    age:25,
    hobby:{
        first: "getting married",
        sec: "2 kids"
    },
    category: 'married'
}

const {name,age:umar,category,hobby} = obj1
console.log(name,umar,category,hobby.sec)