import React from 'react';
import Card from 'react-bootstrap/Card';

const ExperienceCard = ({
  company,
  initials,
  role,
  duration,
  highlights,
  techStack,
}) => (
  <Card className="glass-card exp-card">
    <div className="exp-header">
      <div className="exp-monogram" aria-hidden="true">
        {initials}
      </div>
      <div>
        <h3 className="exp-title">{role}</h3>
        <p className="exp-company">{company}</p>
      </div>
      <span className="exp-duration">{duration}</span>
    </div>
    <ul className="exp-highlights">
      {highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
    <div className="exp-stack">
      {techStack.map((tech) => (
        <span key={tech} className="chip">
          {tech}
        </span>
      ))}
    </div>
  </Card>
);

export default ExperienceCard;
