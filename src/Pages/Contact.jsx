import React from 'react';
import '../Styles/Contact.css';
import personalData from '../Data/personalData';
import SectionTitle from '../Components/SectionTitle';

function Contact() {
  return (
    <section className="contact" id="contact">
      <SectionTitle subtitle="LET'S CONNECT" title="Contact Me" />

      <p>Have a project or opportunity in mind? Feel free to contact me.</p>

      <div className="contact_container">
        <a href={`mailto:${personalData.email}`}>Email Me</a>

        <a
          href={`https://wa.me/${personalData.whatsapp}`}
          target="_blank"
          rel="noreferrer">
          WhatsApp Me
        </a>

        <a href={personalData.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>

        <a href={personalData.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>

      <p className="contact_phone">Phone: {personalData.phone}</p>
    </section>
  );
}

export default Contact;
