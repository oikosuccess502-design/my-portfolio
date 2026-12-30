import React from 'react';
import '../Styles/Education.css';
import educationData from '../Data/educationData';
import SectionTitle from '../Components/SectionTitle';

function Education() {
  return (
    <section className="education" id="education">
      <SectionTitle
        subtitle="MY LEARNING JOURNEY"
        title="Education & Training"
      />

      <div className="education_container">
        {educationData.map((item, index) => (
          <div className="education_card" key={index}>
            <h3>{item.school}</h3>
            <h4>{item.qualification}</h4>
            <p>{item.year}</p>

            {item.status && <p>{item.status}</p>}

            {item.certificates && <p>{item.certificates.join(' and ')}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
