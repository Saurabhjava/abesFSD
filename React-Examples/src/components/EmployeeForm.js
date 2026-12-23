import React, { useState } from "react";
import "./Emp.css";
import ShowEmployee from "./ShowEmployee";
function EmployeeForm() {
  const [emp, setEmp] = useState({ uname: "", dept: "", email: "" });
  const [employees, setEmployees] = useState([]);
  const [err, setErr] = useState({});
  function handleEvent(e) {
    const { name, value } = e.target;
    setEmp({ ...emp, [name]: value });
  }
  function validate() {
    const newError = {};
    if (!emp.uname || !emp.email || !emp.dept)
      newError.all = "All feilds are required";
    if (emp.uname.length < 5) newError.uname = "Name Must be 5 chars";
    if (!(emp.dept === "HR" || emp.dept === "Admin" || emp.dept === "Dev"))
      newError.dept = "Department Must be HR, Admin or Dev ";
    return newError;
  }
  function addUser(e) {
    e.preventDefault();
    const validationError = validate();
    if (Object.keys(validationError).length > 0) {
      setErr(validationError);
    } else {
      setErr({});
      setEmployees([...employees, emp]);
    }
  }
  return (
    <div>
      {err.all && <p style={{ color: "red" }}>{err.all}</p>}
      <form onSubmit={addUser}>
        UserName
        <input type="text" name="uname" onChange={handleEvent} />
        {err.uname && <p style={{ color: "red" }}>{err.uname}</p>}
        Email
        <input type="text" name="email" onChange={handleEvent} />
        Department
        <input type="text" name="dept" onChange={handleEvent} />
        {err.dept && <p style={{ color: "red" }}>{err.dept}</p>}
        <button type="submit">Add User</button>
      </form>
      <ShowEmployee data={employees} />
    </div>
  );
}

export default EmployeeForm;
