import { projects as manualProjects } from '../data/projects';
import { ProjectCard } from '../components/ProjectCard';
import { useGithubRepos } from '../hooks/useGithubRepos';

export function Projects() {
  const { loading, error, projects } = useGithubRepos();
  const combined = [...manualProjects, ...projects];
  return (
    <section>
      <h1>Projects</h1>
      {loading && <p className="loading">Loading GitHub projects…</p>}
      {error && <p className="error">{error}</p>}
      <div className="grid">
        {combined.map((p) => (
          <ProjectCard key={`${p.title}-${p.repoUrl ?? p.demoUrl ?? 'local'}`} project={p} />
        ))}
      </div>
    </section>
  );
}


