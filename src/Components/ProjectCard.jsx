import React from 'react';
import '../Styles/Projects.css';

function ProjectCard(props) {
  return (
    <div className="project_card">
      <div className="project_image">
        {props.image ? (
          <img src={props.image} alt={props.name} />
        ) : (
          <div className="project_placeholder">
            <h3>{props.name}</h3>
          </div>
        )}
      </div>

      <div className="project_details">
        <h3>{props.name}</h3>
        <p>{props.description}</p>

        <div className="project_buttons">
          {props.github && (
            <a href={props.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}

          {props.liveDemo && (
            <a href={props.liveDemo} target="_blank" rel="noreferrer">
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
