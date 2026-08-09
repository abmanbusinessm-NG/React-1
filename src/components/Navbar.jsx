import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <div className="brand">Alex Morgan, CEng</div>

      <div className="nav-links" aria-hidden>
        <NavLink to="/" end className={({isActive}) => isActive ? "active" : ""}>Home</NavLink>
        <NavLink to="/skills" className={({isActive}) => isActive ? "active" : ""}>Skills</NavLink>
        <NavLink to="/projects" className={({isActive}) => isActive ? "active" : ""}>Projects</NavLink>
        <NavLink to="/about" className={({isActive}) => isActive ? "active" : ""}>About</NavLink>
        <NavLink to="/contact" className={({isActive}) => isActive ? "active" : ""}>Contact</NavLink>
      </div>
    </nav>
  );
}