// import "./styles.css";
// import { useState } from "react";
// import Child from "./Child";

// export default function App() {
//   const [word, setWord] = useState("Parent");
//   return (
//     <div className="App">
//       <h1>{word}</h1>
//       <Child changeWord={ word => setWord(word)} />
//     </div>
//   );
// }

import React from "react";
import User from "./Child";
function App() {
  function getName(name) {
    alert(name);
  }
  return (
    <div className="App">
      <h1>Lifting State Up</h1>
      <User getData={getName} />
    </div>
  );
}

export default App;
