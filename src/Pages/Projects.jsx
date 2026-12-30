import React from 'react';
import '../Styles/Projects.css';
import projectsData from '../Data/projectsData';
import ProjectCard from '../Components/ProjectCard';
import SectionTitle from '../Components/SectionTitle';

function Projects() {
  return (
    <section className="projects" id="projects">
      <SectionTitle subtitle="MY WORK" title="Featured Projects" />

      <div className="projects_container">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            description={project.description}
            image={project.image}
            github={project.github}
            liveDemo={project.liveDemo}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
