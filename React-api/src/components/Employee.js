import axios from "axios";
import React, { useEffect, useState } from "react";

function Employee() {
  const [emp, setEmp] = useState([]);
  async function fetchEmployee() {
    let response = await axios.get("http://localhost:4000/employees");
    //let empdata = await response.data;

    setEmp(response.data);
  }
  useEffect(() => {
    fetchEmployee();
  }, []);
  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>EmpId</th>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {emp.map((e, i) => (
            <tr key={i}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employee;
