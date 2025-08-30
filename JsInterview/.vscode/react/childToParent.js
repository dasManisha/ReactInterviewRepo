//how to pass data from Child component to parent component 

// import React from "react";

// const Child = (props) => {
//   return (
//     <>
//       <h1>Child</h1>
//       <button onClick={() => props.changeWord("ania")}>
//         Click to change word
//       </button>
//     </>
//   );
// };

// export default Child;

function User(props) {
    // const name = "Anil Sidhu";
    const name = {
      hobby: "coding",
      company: "google"
    };
  
    return (
      <div>
        <h1>User Name is : </h1>
        <button onClick={() => props.getData(name.hobby)}>Click Me</button>
      </div>
    );
  }
  
  export default User;
  