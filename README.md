# DEVNIX

### AI-Powered GitHub Repository Intelligence Platform

DEVNIX is an AI-powered developer tool that helps developers understand, analyze, and navigate complex GitHub repositories.

It transforms codebases into understandable insights through AI-powered repository analysis, architecture visualization, automated documentation, and conversational codebase exploration.

## Overview

Understanding an unfamiliar codebase can be time-consuming, especially when working with large repositories.

DEVNIX aims to simplify this process by analyzing GitHub repositories and providing developers with structured insights into their codebase.

From understanding project architecture to exploring individual files and asking questions about implementation, DEVNIX brings repository intelligence into one platform.

## Features

The following features are planned and under active development.

- **GitHub Authentication:** Sign in and connect your GitHub account.
- **Repository Integration:** Import and explore GitHub repositories.
- **AI Repository Analysis:** Generate summaries and insights about codebases.
- **Architecture Visualization:** Understand project structure and relationships through visual diagrams.
- **File Explorer:** Navigate repository files and understand their purpose.
- **Entry Point Detection:** Identify important application entry points.
- **Automated Documentation:** Generate structured Markdown documentation.
- **Codebase Chat:** Ask questions about a repository and receive context-aware AI responses.
- **RAG-Based Retrieval:** Retrieve relevant code context to improve AI-generated answers.

## Tech Stack

### Frontend
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Base UI
- Lucide React
- Zustand
- TanStack Query

### Backend
- Next.js Route Handlers
- Node.js
- Auth.js
- GitHub API (Octokit)

### Database & AI
- PostgreSQL
- Neon
- Prisma ORM
- pgvector
- OpenAI API

### Visualization
- Mermaid.js
- Recharts
- React Markdown
- Shiki

### Background Processing
- Inngest

### Testing & Deployment
- Vitest
- Playwright
- GitHub Actions
- Vercel

## Architecture

DEVNIX follows a modular monolith architecture with serverless deployment.

The application is organized into separate functional modules while maintaining a unified codebase.

```text
DEVNIX
│
├── Frontend
│   ├── Dashboard
│   ├── Repository Explorer
│   ├── File Explorer
│   └── AI Chat Interface
│
├── Backend
│   ├── Authentication
│   ├── GitHub Integration
│   ├── Repository Analysis
│   └── AI Services
│
├── Database
│   ├── PostgreSQL
│   ├── Prisma ORM
│   └── pgvector
│
└── Background Processing
    └── Inngest
```

## How It Works

1. A developer authenticates using their GitHub account.
2. DEVNIX retrieves repository information through the GitHub API.
3. Repository analysis is initiated through a background job.
4. The analysis pipeline processes repository files and extracts useful information.
5. AI generates summaries, documentation, and code insights.
6. Relevant information and embeddings are stored in PostgreSQL.
7. Developers explore their repositories and interact with the AI-powered codebase chat.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git
- PostgreSQL knowledge (for database development)

### Installation

Clone the repository:

```bash
git clone https://github.com/ayushbahuguna006-ctrl/devnix.git
```

Navigate to the project:

```bash
cd devnix
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Environment Variables

Create a `.env.local` file in the project root.

The following are planned configuration variables; actual names may evolve during implementation.

```env
DATABASE_URL=

AUTH_SECRET=
AUTH_GITHUB_ID=
AUTH_GITHUB_SECRET=

OPENAI_API_KEY=

INNGEST_EVENT_KEY=
INNGEST_SIGNING_KEY=
```

Never commit environment files or expose API keys and secrets.


