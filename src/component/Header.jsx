import React from "react";
import "./header.css";
import { Link, NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div className="header">
      <div className="container">
        <div className="logo">
          <Link to="/">Movie</Link>
        </div>

        <ul className="nav-links">
          <li>
            <NavLink to="/">WatchList</NavLink>
          </li>
          <li>
            <NavLink to="/watched">Wtched</NavLink>
          </li>
          <li>
            <NavLink className="btn" to="/Add">
              Add
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
