import React, { useState } from "react";
import Child from "./Child";

function Parent() {
  const [name, setName] = useState("");
  const [counter, setCounter] = useState(0);
  function changeName(n) {
    setName(n);
  }
  return (
    <div>
      <h2>Name={name}</h2>
      <h2>Counter={counter}</h2>
      <Child myfn={changeName} myCount={setCounter} count={counter} />
    </div>
  );
}

export default Parent;
