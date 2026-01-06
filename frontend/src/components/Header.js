import React from "react";
import { Link } from "react-router-dom";
import  '../styles/styles.css'

function Header() {
  return (
    <header>
      <div className="logo">
      
          <img src="/logo.jpeg" alt="" />
      
      </div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/students">Student Management</Link></li>
          <li><Link to="/courses">Course Management</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/major">Major</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;