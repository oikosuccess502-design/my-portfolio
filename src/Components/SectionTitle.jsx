import React from 'react';

function SectionTitle(props) {
  return (
    <div className="section_title">
      <p>{props.subtitle}</p>
      <h2>{props.title}</h2>
    </div>
  );
}

export default SectionTitle;
