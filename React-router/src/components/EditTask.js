import React from "react";
import { useParams } from "react-router-dom";

function EditTask() {
  const { name, email } = useParams();
  return (
    <div>
      Name
      <input type="text" value={name} />
      <br></br>
      Email
      <input type="text" value={email} />
      <br></br>
      <button>Update Employee</button>
    </div>
  );
}

export default EditTask;
