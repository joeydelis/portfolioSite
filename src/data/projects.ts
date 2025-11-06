export type Project = {
  title: string;
  description: string;
  tech: string[];
  demoUrl?: string; // e.g., GitHub Pages, Vercel, Netlify live demo
  repoUrl?: string; // GitHub repository URL
};

// Replace demoUrl/repoUrl with your actual project links
export const projects: Project[] = [
  {
    title: 'Portfolio Site',
    description: 'This site, built with React + Vite + TypeScript.',
    tech: ['React', 'TypeScript', 'Vite'],
    demoUrl: 'https://your-gh-username.github.io/portfolio',
    repoUrl: 'https://github.com/your-gh-username/portfolio',
  },
  {
    title: 'Todo App',
    description: 'A simple todo app with filters and persistence.',
    tech: ['React', 'TypeScript'],
    demoUrl: 'https://your-gh-username.github.io/todo-app',
    repoUrl: 'https://github.com/your-gh-username/todo-app',
  },
  {
    title: 'API Explorer',
    description: 'Explore public APIs with a clean UI.',
    tech: ['React', 'CSS'],
    demoUrl: 'https://your-gh-username.github.io/api-explorer',
    repoUrl: 'https://github.com/your-gh-username/api-explorer',
  },
];




