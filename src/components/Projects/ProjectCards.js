import React from 'react';
import Card from 'react-bootstrap/Card';
import { AiFillGithub } from 'react-icons/ai';
import { CgWebsite } from 'react-icons/cg';

function ProjectCards({ title, image, description, tags, demoLink, githubLink }) {
  return (
    <Card className="glass-card project-card">
      {image ? (
        <Card.Img variant="top" src={image} alt={`${title} preview`} className="project-media" />
      ) : (
        <div className="project-placeholder" aria-hidden="true">
          {title}
        </div>
      )}
      <Card.Body className="project-body">
        <Card.Title className="project-title">{title}</Card.Title>
        <Card.Text className="project-description">{description}</Card.Text>
        <div>
          {tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>
        {(demoLink || githubLink) && (
          <div className="project-actions">
            {demoLink && (
              <a href={demoLink} target="_blank" rel="noreferrer" className="btn-gradient">
                <CgWebsite /> Live demo
              </a>
            )}
            {githubLink && (
              <a href={githubLink} target="_blank" rel="noreferrer" className="btn-ghost">
                <AiFillGithub /> Source
              </a>
            )}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;
