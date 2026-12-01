import React, { useEffect, useState } from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import { Link, NavLink } from 'react-router-dom';
import { AiFillGithub, AiOutlineHome, AiOutlineUser } from 'react-icons/ai';
import { FiBriefcase, FiFolder, FiFileText } from 'react-icons/fi';
import { profile } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

const links = [
  { to: '/', label: 'Home', icon: <AiOutlineHome />, end: true },
  { to: '/about', label: 'About', icon: <AiOutlineUser /> },
  { to: '/project', label: 'Projects', icon: <FiFolder /> },
  { to: '/experience', label: 'Experience', icon: <FiBriefcase /> },
  { to: '/resume', label: 'Resume', icon: <FiFileText /> },
];

function NavBar() {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Navbar
      expanded={expanded}
      fixed="top"
      expand="md"
      className={scrolled ? 'sticky' : 'navbar'}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex" onClick={() => setExpanded(false)}>
          <h2>{profile.initials}</h2>
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto align-items-md-center">
            {links.map(({ to, label, icon, end }) => (
              <Nav.Link
                key={to}
                as={NavLink}
                to={to}
                end={end}
                onClick={() => setExpanded(false)}
              >
                <span className="me-1">{icon}</span> {label}
              </Nav.Link>
            ))}
            <Nav.Item className="ms-md-2 mt-2 mt-md-0 d-flex align-items-center">
              <ThemeToggle />
            </Nav.Item>
            <Nav.Item className="ms-md-2 mt-2 mt-md-0">
              <Button
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="fork-btn-inner"
                aria-label="GitHub profile"
              >
                <AiFillGithub style={{ fontSize: '1.1em' }} /> GitHub
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
