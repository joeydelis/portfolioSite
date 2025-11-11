export type Project = {
  title: string;
  description: string;
  tech: string[];
  demoUrl?: string; // e.g., GitHub Pages, Vercel, Netlify live demo
  repoUrl?: string; // GitHub repository URL
};

// Manual projects - add your own projects here
// GitHub projects will be automatically fetched and added
export const projects: Project[] = [];

