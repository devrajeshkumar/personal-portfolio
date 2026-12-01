import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { skillGroups } from '../../data/portfolio';

function Techstack() {
  return (
    <Row className="g-4">
      {skillGroups.map(({ title, skills }) => (
        <Col key={title} xs={12} sm={6} lg={4}>
          <div className="glass-card skill-card">
            <h5>{title}</h5>
            <div>
              {skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}

export default Techstack;
