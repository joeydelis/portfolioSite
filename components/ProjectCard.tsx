'use client';

import { useState } from 'react';
import type { Project } from '@/data/projects';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <article className="card project-card">
      <h2>{project.title}</h2>
      <p>{project.description}</p>
      <div className="tags">
        {project.tech.map((t) => (
          <span className="tag" key={t}>{t}</span>
        ))}
      </div>

      <div className="actions">
        {project.demoUrl && (
          <a className="btn btn-primary" href={project.demoUrl} target="_blank" rel="noreferrer">
            View Demo
          </a>
        )}
        {project.repoUrl && (
          <a className="btn btn-secondary" href={project.repoUrl} target="_blank" rel="noreferrer">
            View Code
          </a>
        )}
        {project.demoUrl && (
          <button className="btn btn-outline" onClick={() => setShowPreview((s) => !s)}>
            {showPreview ? 'Hide Preview' : 'Preview Inline'}
          </button>
        )}
      </div>

      {showPreview && project.demoUrl && (
        <div className="demo-preview">
          <iframe
            title={`${project.title} Demo`}
            src={project.demoUrl}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
          />
        </div>
      )}
    </article>
  );
}

