import React from 'react';
import '../Styles/Footer.css';
import personalData from '../Data/personalData';

function Footer() {
  return (
    <footer className="footer">
      <h2>
        OIKO<span>.</span>
      </h2>

      <p>Building my journey, one project at a time.</p>

      <p>© 2026 Oiko Success. All rights reserved.</p>

      <div className="footer_links">
        <a href={personalData.github} target="_blank" rel="noreferrer">
          GitHub
        </a>

        <a href={personalData.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}

export default Footer;
