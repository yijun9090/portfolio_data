import React from 'react';

const Skills = () => {
  const skillsData = {
    Data: ['SQL', 'Python', 'R', 'Excel'],
    Tools: ['Tableau', 'Power BI', 'Jupyter', 'Git'],
    ML: ['Scikit-learn', 'TensorFlow', 'Pandas', 'NumPy']
  };

  return (
    <section id="skills" className="skills-section">
      <h2>My Skills</h2>
      <div className="skills-grid">
        {Object.entries(skillsData).map(([category, skills]) => (
          <div key={category} className="skill-category">
            <h3>{category}</h3>
            <div className="skill-tags">
              {skills.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;