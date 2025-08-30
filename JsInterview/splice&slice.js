var a = ['sanjay', 'amen', 'rehman', 'rahul', 'karan']

//slice(start, end)
/* var b = a.slice(1,4) */
/* var b = a.slice(1) */

/* var b = a.slice(-2) */
var b = a.slice(-3, -1)
console.log(b)

//splice

var a = ["sanjay","Aman", "Rehman", "karan"]

//splice(index, howmany,'new value', 'delete')
//it change the array in the existince array so it doesn't create a new array


/* a.splice(2,0,"Neha","karan") */
/* a.splice(2,1,"Neha","karavy") */
/* a.splice(2,2,"Neha","karavy") */
/* a.splice(-2,1,"Neha","karavy") */

a.splice(2,2)
console.log(a)