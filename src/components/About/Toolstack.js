import React from 'react';
import { Col, Row } from 'react-bootstrap';
import {
  SiVisualstudiocode,
  SiPostman,
  SiSlack,
  SiVercel,
  SiMacos,
} from 'react-icons/si';

const tools = [
  { name: 'macOS', icon: <SiMacos /> },
  { name: 'VS Code', icon: <SiVisualstudiocode /> },
  { name: 'Postman', icon: <SiPostman /> },
  { name: 'Slack', icon: <SiSlack /> },
  { name: 'Vercel', icon: <SiVercel /> },
];

function Toolstack() {
  return (
    <Row className="g-4 justify-content-center">
      {tools.map(({ name, icon }) => (
        <Col key={name} xs={6} sm={4} md={2}>
          <div className="glass-card tool-tile">
            {icon}
            <span>{name}</span>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Toolstack;
