import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import {
  AiFillGithub,
  AiOutlineMail,
} from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../../data/portfolio';

function Home2() {
  return (
    <Container fluid className="intro-section" id="about">
      <Container>
        <Row className="g-4">
          <Col md={7}>
            <div className="glass-card intro-card">
              <span className="section-eyebrow">About me</span>
              <h3>
                Building products with <span className="purple">clean code</span> and sharp UX
              </h3>
              <p>
                I'm a Full Stack Developer with 4+ years of experience across
                financial news platforms, ad-tech products, and cloud-based
                simulation tools. I work mainly with{' '}
                <span className="purple">React.js, Next.js, Node.js, and Express</span>,
                and I'm currently building Python services with{' '}
                <span className="purple">FastAPI</span>.
              </p>
              <p>
                I care about performance: I've shipped SSR and CSR setups that
                improved SEO and Core Web Vitals, and Redis caching that cut
                API response times.
              </p>
            </div>
          </Col>
          <Col md={5}>
            <div className="glass-card intro-card">
              <span className="section-eyebrow">Get in touch</span>
              <h3>Let's connect</h3>
              <p>
                Always happy to talk about new projects, engineering challenges,
                or ideas worth building.
              </p>
              <a href={`mailto:${profile.email}`} className="social-link">
                <AiOutlineMail /> {profile.email}
              </a>
              <div className="social-links">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <AiFillGithub /> GitHub
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <FaLinkedinIn /> LinkedIn
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
