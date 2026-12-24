import React from "react";
import "../Nav.css";
import { Link, Outlet } from "react-router-dom";

function Product() {
  return (
    <div style={{ textAlign: "left" }}>
      <nav className="site-nav" aria-label="Primary navigation">
        <ul>
          <li>
            <Link to="book">Books</Link>
          </li>
          <li>
            <Link to="mobile">Mobile</Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
}

export default Product;
