import React, { useEffect, useRef } from "react";

function UseRefDemo() {
  const nameRef = useRef("");
  const passRef = useRef("");
  useEffect(() => {
    passRef.current.focus();
  }, []);
  return (
    <div>
      UserName
      <input type="text" ref={nameRef} />
      <br />
      Password
      <input type="text" ref={passRef} />
    </div>
  );
}

export default UseRefDemo;
