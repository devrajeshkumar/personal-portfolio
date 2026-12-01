import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import ProjectCard from './ProjectCards';
import { projects } from '../../data/portfolio';

function Projects() {
  return (
    <Container fluid className="page-section">
      <Container>
        <span className="section-eyebrow">Portfolio</span>
        <h1 className="section-title">
          Selected <span className="gradient-text">projects</span>
        </h1>
        <p className="section-subtitle">
          A mix of production work and side projects, from news and automotive
          platforms to full-stack apps and in-browser machine learning.
        </p>
        <Row className="g-4">
          {projects.map((project) => (
            <Col key={project.title} md={6} lg={4}>
              <ProjectCard {...project} />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
