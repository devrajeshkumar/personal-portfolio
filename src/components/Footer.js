import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { AiFillGithub, AiOutlineMail } from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/portfolio';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">
              Designed &amp; developed by <strong>{profile.name}</strong> · © {year}
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <ul className="footer-icons">
              <li>
                <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <AiFillGithub />
                </a>
              </li>
              <li>
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <FaLinkedinIn />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
