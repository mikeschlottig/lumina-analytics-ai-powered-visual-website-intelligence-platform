# Lumina Analytics

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/lumina-analytics-ai-powered-visual-website-intelligence-platform)

A full-stack application built on Cloudflare Workers with Durable Objects for stateful data storage, React frontend with Shadcn UI, and Hono for API routing. This template demonstrates a real-time chat application with users, chat boards, and messages, providing a production-ready foundation for scalable web apps.

## Features

- **Serverless Backend**: Cloudflare Workers with Hono routing and Durable Objects for entities (Users, ChatBoards).
- **Indexed Entities**: Automatic listing, pagination, CRUD operations, and seeding for entities.
- **Modern Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Shadcn UI components.
- **Data Fetching**: TanStack Query for optimistic updates and caching.
- **Real-time Chat**: Messages stored per chat board with optimistic UI.
- **Theme Support**: Dark/light mode with persistence.
- **Error Handling**: Global error boundaries and client error reporting.
- **Responsive Design**: Mobile-first with sidebar layout option.
- **Type-Safe**: Full TypeScript support across frontend and backend with shared types.

## Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, TypeScript
- **Frontend**: React 18, Vite, TypeScript, Tailwind CSS, Shadcn/UI, Lucide React
- **Data**: TanStack Query, React Router, Zustand (optional)
- **State**: Immer (enabled), Durable Objects for persistence
- **Dev Tools**: Bun, Wrangler, ESLint, Tailwind
- **UI Libraries**: Radix UI, Class Variance Authority, Tailwind Merge

## Quick Start

1. **Clone and Install**:
   ```bash
   git clone <your-repo-url>
   cd lumina-analytics-wez2s2dfv6fdxgi5nbzu8
   bun install
   ```

2. **Generate Worker Types**:
   ```bash
   bun run cf-typegen
   ```

3. **Development**:
   ```bash
   bun dev
   ```
   Opens at `http://localhost:3000` (or `$PORT`). Frontend hot-reloads, API proxied to local Worker.

4. **Build and Preview**:
   ```bash
   bun build
   bun preview
   ```

## Development

### Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Start dev server (Vite + Worker proxy) |
| `bun build` | Build for production |
| `bun preview` | Local preview of production build |
| `bun lint` | Lint codebase |
| `bun cf-typegen` | Generate Cloudflare Worker types |
| `bun deploy` | Build + deploy to Cloudflare |

### Project Structure

```
├── shared/          # Shared types and mock data
├── src/             # React frontend
│   ├── components/  # Shadcn UI + app components
│   ├── hooks/       # Custom React hooks
│   ├── lib/         # Utilities, API client, error reporter
│   └── pages/       # Route-based pages
├── worker/          # Cloudflare Worker backend
│   ├── core-utils.ts # Entity base classes + API helpers
│   ├── entities.ts   # UserEntity, ChatBoardEntity
│   └── user-routes.ts # Custom API routes
├── vite.config.ts   # Vite + Cloudflare plugin
└── wrangler.jsonc   # Worker config + Durable Objects
```

### Customizing

- **Backend**: Add routes in `worker/user-routes.ts`. Entities in `worker/entities.ts`.
- **Frontend**: Edit `src/pages/HomePage.tsx` or add routes in `src/main.tsx`.
- **Shared Types**: Update `shared/types.ts` for new entities.
- **UI**: Use Shadcn components from `@/components/ui/*`. Add via `npx shadcn-ui@latest add <component>`.
- **Sidebar**: Customize `src/components/app-sidebar.tsx` or use `AppLayout` in pages.

### Local Testing

- Seed data auto-loads on first API call (Users/Chats).
- Test CRUD: `/api/users`, `/api/chats`, `/api/chats/:id/messages`.
- Errors reported to `/api/client-errors`.

## Deployment

Deploy to Cloudflare Workers with zero-config scaling.

1. **Login to Wrangler**:
   ```bash
   npx wrangler login
   ```

2. **Deploy**:
   ```bash
   bun deploy
   ```
   Deploys Worker + static assets. Access at `<worker>.<subdomain>.workers.dev`.

3. **Custom Domain** (optional):
   Edit `wrangler.jsonc` and run `bun deploy`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/mikeschlottig/lumina-analytics-ai-powered-visual-website-intelligence-platform)

### Production Notes

- Durable Objects handle global state with automatic sharding.
- Assets served as SPA with Worker handling `/api/*`.
- Observability enabled for logs/metrics.
- No external DB required – everything in Durable Objects.

## License

MIT License. See [LICENSE](LICENSE) for details.