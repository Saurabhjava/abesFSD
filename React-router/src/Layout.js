import React from "react";
import "./Nav.css";
import { Link } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav className="site-nav" aria-label="Primary navigation">
        <ul>
          <li>
            <Link to="home" className="active">
              Home
            </Link>
          </li>
          <li>
            <Link to="about">About</Link>
          </li>
          <li>
            <Link to="prod">Product</Link>
          </li>
          <li>
            <Link to="login">Login</Link>
          </li>
          <li>
            <Link to="contect">Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Layout;
