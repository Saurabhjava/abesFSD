import React, { useEffect, useState } from "react";
import Employee from "./Employee";
import axios from "axios";

function AddEmployee() {
  const URL = "http://localhost:4000/employees";
  const [emp, setEmp] = useState({ name: "", email: "" });
  const [empdata, setEmpdata] = useState([]);

  async function fetchEmployee() {
    const response = await axios.get(URL);
    setEmpdata(response.data);
  }
  useEffect(() => {
    fetchEmployee();
  }, []);
  function handleChange(e) {
    setEmp({ ...emp, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    axios
      .post(URL, emp)
      .then((response) => console.log(response.data))
      .catch((err) => console.log(err));
    fetchEmployee();
  }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        Name
        <input type="text" name="name" onChange={handleChange} />
        <br></br>
        Email
        <input type="text" name="email" onChange={handleChange} />
        <br></br>
        <button>AddEmployee</button>
      </form>
      <Employee data={empdata} />
    </div>
  );
}

export default AddEmployee;
