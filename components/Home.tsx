'use client';

import { projects as manualProjects } from '@/data/projects';
import { useGithubRepos } from '@/hooks/useGithubRepos';
import { ProjectCard } from '@/components/ProjectCard';

export function Home() {
  const { loading, error, projects } = useGithubRepos();
  const combined = [...manualProjects, ...projects];

  return (
    <div className="home">
      {/* Hero Section */}
      <section id="hero" className="hero section dark-background">
        <div className="container">
          <h2>Joey D</h2>
          <p>I'm a <span className="typed" data-typed-items="Developer, Designer, Freelancer, Problem Solver">Developer</span></p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section">
        <div className="container section-title">
          <h2>About</h2>
          <p>
            I'm a developer who loves building clean, fast, and delightful web experiences.
            This is a simple portfolio to showcase who I am and what I build.
          </p>
        </div>

        <div className="container">
          <div className="row gy-4 justify-content-center">
            <div className="col-lg-8 content">
              <h2>Full Stack Developer & Designer</h2>
              <p className="fst-italic py-3">
                Passionate about creating innovative solutions and bringing ideas to life through code.
              </p>
              <div className="row">
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-chevron-right"></i> <strong>Website:</strong> <span>www.example.com</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Phone:</strong> <span>+1 216 559 3520</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>City:</strong> <span>Cleveland, OH</span></li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-chevron-right"></i> <strong>Degree:</strong> <span>Bachelor's CIS</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Email:</strong> <span>delis.12@osu.edu</span></li>
                    <li><i className="bi bi-chevron-right"></i> <strong>Freelance:</strong> <span>Available</span></li>
                  </ul>
                </div>
              </div>
              <p className="py-3">
                I enjoy solving problems with code, learning new technologies, and sharing knowledge.
                My focus areas include React, TypeScript, and modern front-end tooling. I'm always
                looking for opportunities to work on exciting projects and collaborate with talented people.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="projects" className="portfolio section light-background">
        <div className="container section-title">
          <h2>Portfolio</h2>
          <p>Check out some of my recent projects and work</p>
        </div>

        <div className="container">
          {loading && <p className="loading">Loading GitHub projects…</p>}
          {error && <p className="error">{error}</p>}
          <div className="row gy-4">
            {combined.map((p) => (
              <div key={`${p.title}-${p.repoUrl ?? p.demoUrl ?? 'local'}`} className="col-lg-4 col-md-6 portfolio-item">
                <ProjectCard project={p} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
        <div className="container section-title">
          <h2>Contact</h2>
          <p>Want to work together? Get in touch!</p>
        </div>

        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-12">
              <div className="info-wrap">
                <div className="info-item d-flex">
                  <i className="bi bi-envelope flex-shrink-0"></i>
                  <div>
                    <h3>Email</h3>
                    <p><a href="mailto:joey@example.com">delis.12@osu.edu</a></p>
                  </div>
                </div>
                <div className="info-item d-flex">
                  <i className="bi bi-linkedin flex-shrink-0"></i>
                  <div>
                    <h3>LinkedIn</h3>
                    <p><a href="https://www.linkedin.com/in/josephdelis/" target="_blank" rel="noreferrer">Connect with me on LinkedIn</a></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

