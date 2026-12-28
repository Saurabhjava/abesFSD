import axios from "axios";
import React, { useEffect, useState } from "react";

function Post() {
  const [postData, setPostData] = useState([]);
  async function fetchPost() {
    // const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    // const data = await response.json();
    // setPostData(data);
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/posts",
    );
    const data = await response.data;
    setPostData(data);
  }
  useEffect(() => {
    fetchPost();
  }, []);
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
          </tr>
        </thead>
        <tbody>
          {postData.map((e, i) => (
            <tr key={i}>
              <td>{e.id}</td>
              <td>{e.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Post;
