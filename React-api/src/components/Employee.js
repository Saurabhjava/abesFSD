import axios from "axios";
import React, { useEffect, useState } from "react";

function Employee(props) {
  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>EmpId</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {props.data.map((e, i) => (
            <tr key={i}>
              <td>{e.id}</td>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>
                <button style={{ backgroundColor: "red" }}>Remove</button>
                <button style={{ backgroundColor: "Green" }}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Employee;
