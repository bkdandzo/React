import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <NavLink to="/">
        <h3>Home</h3>
      </NavLink>

      <NavLink to="/Items">
        <h3>Items</h3>
      </NavLink>

      <NavLink to="/Services">
        <h3>Services</h3>
      </NavLink>

      <NavLink to="/FAQ">
        <h3>FAQ</h3>
      </NavLink>
    </div>
  );
};

export default Navbar;
