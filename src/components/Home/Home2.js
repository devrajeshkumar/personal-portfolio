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
                I'm a Full Stack Developer and Software Architect with 4+ years of
                experience across financial news platforms, ad-tech products, and
                cloud-native simulation platforms. I work mainly with{' '}
                <span className="purple">React.js, Next.js, Node.js, and FastAPI</span>,
                and I design and deliver cloud-native workflows on{' '}
                <span className="purple">Kubernetes, Argo Workflows, and ArgoCD</span>.
              </p>
              <p>
                I care about performance and reliability: I've shipped SSR and CSR
                setups that improved SEO and Core Web Vitals, Redis caching that cut
                API response times, and GitOps-based delivery on Azure and AWS.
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
