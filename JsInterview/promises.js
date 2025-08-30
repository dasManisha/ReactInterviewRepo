//Async Js Programming
//callback, promises ,Async and await

const datas = [
  {
    name: "manisha",
    profession: "software engineer",
  },
  {
    name: "mania",
    profession: "software engineer",
  },
];

function getdata() {
  setTimeout(() => {
    let output = "";
    datas.forEach((data, index) => {
      output += `<li> ${data.name}</li>`;
    });
    document.body.innerHTML = output;
  }, 1000); //5000 without using cb with cb 1000
}


// function createdata(newdata,callback){
//     setTimeout(()=>{
//         datas.push(newdata);
//         callback()
//     },2000);

// }
// getdata()
// createdata({name:"vivek", Profession:"software engineer"},getdata)

function createdata(newdata) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      datas.push(newdata);
      let error = false;
      if (!error) {
        resolve();
      } else {
        reject("kuch sahi nhi hai");
      }
    }, 2000);
  });
}
getdata();

// createdata({ name: "vivek", Profession: "software engineer" })
//   .then(getdata)
//   .catch((err) => console.log(err));

async function start(){
    await createdata({name:'vivek', profession:'software engineer'});
    getdata()
}
start();
