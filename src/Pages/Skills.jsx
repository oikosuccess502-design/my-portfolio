import React from 'react';
import '../Styles/Skills.css';
import skillsData from '../Data/skillsData';
import SkillCard from '../Components/SkillCard';
import SectionTitle from '../Components/SectionTitle';

function Skills() {
  return (
    <section className="skills" id="skills">
      <SectionTitle subtitle="WHAT I KNOW" title="My Skills" />

      <div className="skills_container">
        {skillsData.map((skill, index) => (
          <SkillCard key={index} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
