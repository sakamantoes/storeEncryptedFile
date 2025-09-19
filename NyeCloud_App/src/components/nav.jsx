import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="z-20 bg-blue-400 p-3 text-white">
      <h1 className="bitcount-grid-double text-3xl font-bold">NyeClouds</h1>

      <ul>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </div>
  );
};

export default Nav;
