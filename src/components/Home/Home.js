import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AiOutlineDownload, AiOutlineArrowRight } from 'react-icons/ai';
import resumePdf from '../../Assets/RAJESH_NITP.pdf';
import Home2 from './Home2';
import Type from './Type';
import { profile, stats, experiences } from '../../data/portfolio';

function Home() {
  const current = experiences[0];

  return (
    <section>
      <Container fluid className="page-section hero" id="home">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={7} className="fade-up">
              <span className="hero-badge">
                <span className="dot" /> Full Stack · DevOps · {profile.location.split(',')[0]}
              </span>
              <h1 className="hero-name">
                Hi, I'm <span className="gradient-text">{profile.name}</span>
              </h1>
              <div className="hero-role">
                <Type />
              </div>
              <p className="hero-summary">
                I build fast, scalable web applications and the cloud-native
                platforms behind them, from distributed simulation workflows on
                Kubernetes to content-heavy news sites.
              </p>
              <div className="hero-cta">
                <Link to="/project" className="btn-gradient">
                  View my work <AiOutlineArrowRight />
                </Link>
                <a href={resumePdf} download className="btn-ghost">
                  <AiOutlineDownload /> Download CV
                </a>
              </div>
            </Col>

            <Col lg={5} className="fade-up-delay">
              <div className="bento">
                {stats.map(({ value, label }) => (
                  <div key={label} className="bento-tile bento-stat">
                    <div className="bento-value">{value}</div>
                    <div className="bento-label">{label}</div>
                  </div>
                ))}
                <div className="bento-tile bento-wide">
                  <span className="bento-label">Currently</span>
                  <div className="bento-title">{current.role}</div>
                  <div className="bento-meta">{current.company}</div>
                </div>
                <div className="bento-tile bento-wide bento-location">
                  <span className="bento-label">Based in</span>
                  <div className="bento-title">{profile.location}</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Home2 />
    </section>
  );
}

export default Home;
