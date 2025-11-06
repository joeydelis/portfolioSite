import { useEffect, useMemo, useState } from 'react';
import { EXCLUDE_FORKS, GITHUB_TOPICS_FILTER, GITHUB_USERNAME } from '../config';
import type { Project } from '../data/projects';

type GithubRepo = {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  topics?: string[];
  homepage?: string | null; // often used for demo links (e.g., GitHub Pages)
  fork?: boolean;
  language?: string | null;
};

type State = {
  loading: boolean;
  error?: string;
  projects: Project[];
};

export function useGithubRepos(): State {
  const [state, setState] = useState<State>({ loading: true, projects: [] });

  useEffect(() => {
    if (!GITHUB_USERNAME) {
      setState({ loading: false, projects: [], error: 'Set GITHUB_USERNAME in src/config.ts' });
      return;
    }

    let cancelled = false;
    const controller = new AbortController();

    async function fetchRepos() {
      try {
        setState((s) => ({ ...s, loading: true, error: undefined }));
        // GitHub REST API for public repos
        const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`, {
          headers: { Accept: 'application/vnd.github+json' },
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`GitHub API error: ${res.status}`);
        }
        const repos: GithubRepo[] = await res.json();

        const filtered = repos.filter((r) => {
          if (EXCLUDE_FORKS && r.fork) return false;
          if (GITHUB_TOPICS_FILTER.length > 0) {
            const topics = (r.topics ?? []).map((t) => t.toLowerCase());
            const hasAll = GITHUB_TOPICS_FILTER.every((t) => topics.includes(t.toLowerCase()));
            if (!hasAll) return false;
          }
          return true;
        });

        const mapped: Project[] = filtered.map((r) => ({
          title: r.name,
          description: r.description ?? '—',
          tech: r.language ? [r.language] : [],
          demoUrl: r.homepage || undefined,
          repoUrl: r.html_url,
        }));

        if (!cancelled) setState({ loading: false, projects: mapped });
      } catch (err: any) {
        if (cancelled) return;
        setState({ loading: false, projects: [], error: err?.message ?? 'Failed to load GitHub repos' });
      }
    }

    fetchRepos();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return state;
}




