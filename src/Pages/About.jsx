import React from 'react';
import '../Styles/About.css';
import personalData from '../Data/personalData';
import SectionTitle from '../Components/SectionTitle';

function About() {
  return (
    <section className="about" id="about">
      <SectionTitle subtitle="GET TO KNOW ME" title="About Me" />

      <div className="about_content">
        <p>{personalData.about}</p>

        <p>
          I am currently developing my skills through practical projects and
          continuous learning.
        </p>
      </div>
    </section>
  );
}

export default About;
