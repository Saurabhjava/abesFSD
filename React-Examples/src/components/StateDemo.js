import React, { useEffect, useState } from "react";

function StateDemo() {
  const [counter, setCounter] = useState(0);
  const [msg, setMessage] = useState("Hello React");

  useEffect(() => {
    document.title = `Counter State Changed`;
  }, [counter]);
  useEffect(() => {
    document.title = `Message Changed`;
  }, [msg]);
  function incrCounter() {
    setCounter(counter + 1);
  }
  function changeMessage() {
    setMessage("Message Change " + counter);
  }
  function descCounter() {
    setCounter(counter - 1);
  }
  return (
    <div>
      <h1>{msg}</h1>
      <h1>Counter={counter}</h1>
      <button onClick={() => incrCounter()}>Count++</button>
      <button onClick={() => descCounter()}>Count--</button>
      <button onClick={changeMessage}>Change Message</button>
    </div>
  );
}

export default StateDemo;
