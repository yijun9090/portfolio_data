import React from 'react';

const Teaching = () => {
  const teachingData = [
    {
      role: 'Data Science Instructor',
      content: 'Led workshops on data analysis and visualization techniques for university students.',
      results: 'Helped 50+ students improve their data skills and secure internships.'
    },
    {
      role: 'Corporate Trainer',
      content: 'Conducted training sessions on business intelligence tools for company employees.',
      results: 'Trained 100+ professionals, resulting in improved data literacy across departments.'
    }
  ];

  return (
    <section id="teaching" className="teaching-section">
      <h2>Teaching & Mentorship</h2>
      <div className="teaching-list">
        {teachingData.map((item, index) => (
          <div key={index} className="teaching-item">
            <h3>{item.role}</h3>
            <p>{item.content}</p>
            <p className="results">{item.results}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Teaching;