import React from 'react';
import '../Styles/Navbar.css';
import personalData from '../Data/personalData';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar_logo">
        <h2>
          OIKO<span>.</span>
        </h2>
      </div>

      <div className="navbar_links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a
        href={`https://wa.me/${personalData.whatsapp}`}
        target="_blank"
        rel="noreferrer"
        className="navbar_button">
        Let's Talk
      </a>
    </nav>
  );
}

export default Navbar;
