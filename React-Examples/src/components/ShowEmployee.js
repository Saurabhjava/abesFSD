import React from "react";
import "./Emp.css";

function ShowEmployee(props) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
          </tr>
        </thead>
        <tbody>
          {props.data.map((e) => (
            <tr>
              <td>{e.uname}</td>
              <td>{e.email}</td>
              <td>{e.dept}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ShowEmployee;
