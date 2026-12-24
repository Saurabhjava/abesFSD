import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [empdata, setEmpdata] = useState([
    { empid: "101", name: "Saurabh", email: "saurabh@gmail.com" },
    { empid: "102", name: "Saurabh1", email: "saurabh1@gmail.com" },
    { empid: "103", name: "Saurabh2", email: "saurabh2@gmail.com" },
    { empid: "104", name: "Saurabh3", email: "saurabh3@gmail.com" },
  ]);
  const navigate = useNavigate();
  return (
    <div>
      Home Component
      <table border="1">
        <thead>
          <tr>
            <th>EmployeeID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {empdata.map((e, i) => (
            <tr>
              <td>{e.empid}</td>
              <td>{e.name}</td>
              <td>{e.email}</td>
              <td>
                <button
                  onClick={() => navigate(`/myTask/${e.name}/${e.email}`)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
