import React, { useState, useMemo, useEffect } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  const [item, setItem] = useState(10);

  const countFunc = useMemo(
    function multiCount() {
      console.log("multicount");
      return count * 1;
    },
    [count]
  );

//   function multiCount() {
//     console.log("multicount");
//     return count * 1;
//   }

  return (
    <>
      <h1>Use Memo</h1>
      <h1>{count}</h1>
      <h1>{item}</h1>
      {/* <h1>{multiCount()}</h1> */}
      <h1>{countFunc}</h1>
      <button onClick={() => setCount(count + 1)}>Click</button>
      <button onClick={() => setItem(item * 10)}>Click</button>
    </>
  );
};

export default App;


/**
 * useMemo vs useCallBack - this are actually same both useMemo and usecallBack
 *                          increase the performance of the App
 * usememo - return a memoized value }
 * useCallBack - return a memoized function {use when ever there is a component and function}
 */