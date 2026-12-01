import React from 'react';
import { Container } from 'react-bootstrap';
import ExperienceCard from './ExperienceCard';
import { experiences } from '../../data/portfolio';

function Experience() {
  return (
    <Container fluid className="page-section">
      <Container>
        <span className="section-eyebrow">Career</span>
        <h1 className="section-title">
          My <span className="gradient-text">experience</span>
        </h1>
        <p className="section-subtitle">
          Three companies, from ad-tech and news platforms to cloud-based
          vehicle simulation.
        </p>
        <div className="timeline">
          {experiences.map((exp) => (
            <div key={exp.company} className="timeline-item fade-up">
              <ExperienceCard {...exp} />
            </div>
          ))}
        </div>
      </Container>
    </Container>
  );
}

export default Experience;
