# Portfolio Site

A modern portfolio website built with Next.js, TypeScript, and Bootstrap 5, styled with the iPortfolio template.

## Features

- 🚀 Built with Next.js 14 and TypeScript
- 🎨 Styled with Bootstrap 5 and iPortfolio template
- 📱 Fully responsive design
- 🔗 Automatic GitHub repository fetching
- ⚡ Optimized for performance

## Getting Started

### Install Dependencies

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for Production

```bash
npm run build
npm start
```

## Configuration

Edit `config.ts` to customize:

- `GITHUB_USERNAME`: Your GitHub username for automatic project fetching
- `GITHUB_TOPICS_FILTER`: Filter repos by topics (leave empty for all)
- `EXCLUDE_FORKS`: Whether to exclude forked repositories

## Deployment

This project is ready to deploy on Vercel:

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Bootstrap 5, Custom CSS
- **Icons**: Bootstrap Icons
- **Deployment**: Vercel

