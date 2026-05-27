# StuAssist

**Guidance Beyond Classrooms** — A structured student growth and career guidance platform focused on helping students follow learning roadmaps, track skill progress, build consistency, and achieve career readiness through clear and organized guidance.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router v7
- Zustand (global state)
- TanStack Query (server state)
- Framer Motion (subtle animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Demo Login

Use any email/password on the login page — auth is mocked for frontend development.

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable primitives (Button, Card, Input…)
│   ├── layout/       # Sidebar, Navbar, PageHeader
│   ├── dashboard/    # Dashboard widgets
│   ├── landing/      # Marketing landing page sections
│   ├── roadmap/      # Roadmap-specific (future)
│   ├── career/       # Career-specific (future)
│   ├── progress/     # Progress-specific (future)
│   └── common/       # Logo, EmptyState
├── pages/            # Route-level views
├── layouts/          # App, Auth, Public shells
├── routes/           # Router config + ProtectedRoute
├── hooks/
├── services/
├── store/
├── utils/
├── assets/
└── styles/
```

## Scripts

| Command        | Description          |
|----------------|----------------------|
| `npm run dev`  | Start dev server     |
| `npm run build`| Production build     |
| `npm run preview` | Preview production build |
