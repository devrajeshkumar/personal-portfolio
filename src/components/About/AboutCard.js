import React from 'react';
import { ImPointRight } from 'react-icons/im';
import { profile } from '../../data/portfolio';

function AboutCard() {
  return (
    <div className="glass-card about-card">
      <p>
        Hi, I'm <strong>{profile.name}</strong>, a Full Stack Developer and Software
        Architect from <span className="purple">{profile.location}</span>. I'm currently
        building cloud-native vehicle simulation tools at <strong>HBK</strong>, working with
        Next.js, Node.js, FastAPI, Kubernetes and Argo Workflows.
      </p>
      <p>
        Before that, I spent nearly two years at <strong>Times Network</strong> building
        SSR and CSR applications for news and automotive sites, and
        began my career at <strong>AppBroda</strong>, where I built ad-tech tooling
        that helps app developers monetize their apps.
      </p>
      <p>Outside of code, I enjoy:</p>
      <ul className="interest-list">
        {profile.interests.map((interest) => (
          <li key={interest} className="chip">
            <ImPointRight /> {interest}
          </li>
        ))}
      </ul>
      <blockquote className="quote-block mb-0">"{profile.quote}"</blockquote>
    </div>
  );
}

export default AboutCard;
