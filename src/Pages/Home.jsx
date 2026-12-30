import React from 'react';
import '../Styles/Home.css';
import personalData from '../Data/personalData';
import profile from '../assets/profile.jpg';

function Home() {
  return (
    <section className="home" id="home">
      <div className="home_content">
        <p className="home_welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>{personalData.name}</span>
        </h1>

        <h2>{personalData.title}</h2>

        <p className="home_description">
          I build responsive and user-friendly websites using modern frontend
          technologies.
        </p>

        <div className="home_buttons">
          <a href="#projects" className="home_project_button">
            View My Projects
          </a>

          <a href="#contact" className="home_contact_button">
            Contact Me
          </a>
        </div>
      </div>

      <div className="home_image">
        <img src={profile} alt="" />
      </div>
    </section>
  );
}

export default Home;
