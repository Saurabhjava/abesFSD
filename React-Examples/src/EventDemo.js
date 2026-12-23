import React, { useState } from "react";

function EventDemo() {
  let [btnText, setBtnText] = useState("ClickMe");
  function clickMe(name) {
    alert("Hello " + name);
    setBtnText("Button Clicked");
    console.log(btnText);
  }
  return (
    <div>
      <button onClick={() => clickMe("Shruti")}>{btnText}</button>
    </div>
  );
}

export default EventDemo;
