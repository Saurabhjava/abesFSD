import React from "react";
import "./Child.css";

function Child(props) {
  return (
    <div className="ch">
      <h2>Child Component</h2>
      <button onClick={() => props.myfn("Soumya")}>Send Name To Parent</button>
      <button onClick={() => props.myCount(props.count + 1)}>count++</button>
      <button onClick={() => props.myCount(props.count - 1)}>count--</button>
    </div>
  );
}

export default Child;
