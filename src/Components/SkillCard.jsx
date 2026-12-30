import React from 'react';
import '../Styles/Skills.css';

function SkillCard(props) {
  return (
    <div className="skill_card">
      <h3>{props.name}</h3>
      <p>{props.level}</p>
    </div>
  );
}

export default SkillCard;
