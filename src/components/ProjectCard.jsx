import React, { useState } from 'react';

const ProjectCard = ({ project }) => {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);

  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p className="impact">{project.impact}</p>
      <div className="tech-tags">
        {project.tech.map((tech, index) => (
          <span key={index} className="tech-tag">{tech}</span>
        ))}
      </div>
      <div
        onMouseEnter={() => setIsDescriptionVisible(true)}
        onMouseLeave={() => setIsDescriptionVisible(false)}
        onFocus={() => setIsDescriptionVisible(true)}
        onBlur={() => setIsDescriptionVisible(false)}
      >
        <button
          className="view-project-btn"
          type="button"
        >
          View Project
        </button>

        {isDescriptionVisible && <p className="description">{project.description}</p>}
      </div>
    </div>
  );
};

export default ProjectCard;