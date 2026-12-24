import React, { useState } from "react";

function Login(props) {
  const [user, setUser] = useState({ uname: "", pass: "" });
  function changeHandler(e) {
    setUser({ ...user, [e.target.name]: e.target.value });
  }
  function validateUser() {
    if (user.uname === "Admin" && user.pass === "Admin") {
      alert("Login Success");
      props.isAuthenticated(true);
    } else {
      alert("Not valid User");
      props.isAuthenticated(false);
    }
  }
  return (
    <div>
      UserName
      <input type="text" name="uname" onChange={changeHandler} />
      <br></br>
      Password
      <input type="password" name="pass" onChange={changeHandler} />
      <br></br>
      <button onClick={validateUser}>Login</button>
    </div>
  );
}

export default Login;
