import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Aboutcard from './AboutCard';
import Techstack from './Techstack';
import Toolstack from './Toolstack';
import laptopImg from '../../Assets/about.png';
import { FiBookOpen } from 'react-icons/fi';
import { education } from '../../data/portfolio';

function About() {
  return (
    <Container fluid className="page-section">
      <Container>
        <Row className="align-items-center">
          <Col md={7} className="fade-up">
            <span className="section-eyebrow">Who I am</span>
            <h1 className="section-title">
              Know who <span className="gradient-text">I'm</span>
            </h1>
            <Aboutcard />
          </Col>
          <Col md={5} className="text-center fade-up-delay">
            <img src={laptopImg} alt="Developer at work" className="img-fluid about-photo" />
          </Col>
        </Row>

        <Row className="mt-5">
          <Col md={12}>
            <div className="glass-card education-card">
              <FiBookOpen className="education-icon" />
              <div>
                <span className="section-eyebrow mb-1">Education</span>
                <h4 className="mb-1">{education.school}</h4>
                <p className="mb-0 text-muted">
                  {education.degree} · {education.duration}
                </p>
              </div>
            </div>
          </Col>
        </Row>

        <div className="mt-5">
          <span className="section-eyebrow">Skillset</span>
          <h2 className="section-title">
            Professional <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            The languages, frameworks and platforms I use day to day.
          </p>
          <Techstack />
        </div>

        <div className="mt-5">
          <span className="section-eyebrow">Toolkit</span>
          <h2 className="section-title">
            Tools I <span className="gradient-text">use</span>
          </h2>
          <Toolstack />
        </div>
      </Container>
    </Container>
  );
}

export default About;
