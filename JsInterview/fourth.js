// how to find the count of duplicates in an array
const months = ["May","Feb","May","April","jan","Feb"];
const countOfDuplicate = months.reduce((obj, months) =>{
    if (obj [months] == undefined){
        obj[months] = 1;return obj;
    }
    else{
        obj[months]++;
        return obj;
    }
},{});
console.log(countOfDuplicate )