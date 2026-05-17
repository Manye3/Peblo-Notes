# 🪨 Peblo Notes — AI-Powered Notes Workspace

A beautiful, production-grade collaborative notes workspace built with modern web technologies. Capture ideas, generate AI summaries, extract action items, and share your notes with the world.

---

## 📖 Project Overview

**Peblo Notes** is a full-stack AI-powered notes application that combines the clean aesthetics of Notion with the speed of Linear. It's designed for individuals who want a beautiful, fast, and intelligent note-taking experience.

### Why Peblo Notes?

- **AI-First**: Built-in Anthropic Claude integration for smart summaries, action item extraction, and title suggestions
- **Beautiful Design**: Dark-first design with custom typography (Syne, DM Sans, JetBrains Mono) and carefully crafted UI
- **Rich Text Editing**: TipTap-powered editor with markdown support, toolbar, and preview mode
- **Instant Save**: Auto-save with debounce — never lose your work
- **Public Sharing**: One-click public share links for any note
- **Dashboard Insights**: Productivity metrics, activity charts, and tag analytics

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Next.js 14 (App Router)               │
│  ┌───────────────────┐    ┌────────────────────────┐    │
│  │    Frontend        │    │    API Routes           │    │
│  │  ┌─────────────┐  │    │  ┌──────────────────┐  │    │
│  │  │ React + TS   │  │    │  │ Auth (JWT/bcrypt)│  │    │
│  │  │ TipTap       │──────│  │ Notes CRUD       │  │    │
│  │  │ Zustand      │  │    │  │ AI (Claude API)  │  │    │
│  │  │ Recharts     │  │    │  │ Sharing          │  │    │
│  │  └─────────────┘  │    │  └────────┬─────────┘  │    │
│  └───────────────────┘    │           │             │    │
│                           └───────────┼─────────────┘    │
│                                       │                  │
│                              ┌────────▼─────────┐       │
│                              │   Prisma ORM      │       │
│                              │   PostgreSQL DB    │       │
│                              └──────────────────┘       │
└─────────────────────────────────────────────────────────┘
                                       │
                              ┌────────▼─────────┐
                              │   Anthropic API    │
                              │   (Claude Sonnet)  │
                              └──────────────────┘
```

---

## 🛠️ Tech Stack

| Technology | Purpose | Why? |
|---|---|---|
| **Next.js 14** | Full-stack framework | App Router, server components, API routes in one repo |
| **TypeScript** | Type safety | Catch errors at compile time, better DX |
| **Tailwind CSS** | Styling | Utility-first, rapid development, consistent design |
| **Prisma** | ORM | Type-safe database queries, easy migrations |
| **PostgreSQL** | Database | Robust, supports arrays for tags, production-ready |
| **TipTap** | Rich text editor | Extensible, ProseMirror-based, great DX |
| **Zustand** | State management | Minimal boilerplate, excellent TypeScript support |
| **Anthropic Claude** | AI features | Best-in-class reasoning for note analysis |
| **Jose** | JWT handling | Edge-compatible, works with Next.js middleware |
| **Recharts** | Charts | Composable, React-native charting library |
| **Zod** | Validation | Runtime type checking for API inputs |
| **React Hook Form** | Form handling | Performant forms with minimal re-renders |
| **Sonner** | Toast notifications | Beautiful, accessible, easy to use |

---

## ✅ Features

- [x] **Authentication** — JWT-based auth with bcrypt password hashing
- [x] **Notes CRUD** — Create, read, update, archive notes
- [x] **Rich Text Editor** — TipTap with bold, italic, headings, lists, code blocks
- [x] **Markdown Preview** — Toggle between edit and preview modes
- [x] **Auto-Save** — Debounced 800ms auto-save with status indicator
- [x] **AI Integration** — Claude-powered summaries, action items, title suggestions
- [x] **Public Sharing** — One-click share links, beautiful public view
- [x] **Dashboard** — Stats cards, weekly activity chart, tag cloud, recent notes
- [x] **Tag System** — Color-coded tags, multi-tag filtering, tag cloud
- [x] **Search** — Debounced full-text search across titles and content
- [x] **Sort and Filter** — Sort by date, filter by tags, view archived
- [x] **Dark/Light Theme** — Dark mode default with theme toggle
- [x] **Responsive Design** — Collapsible sidebar, mobile-friendly
- [x] **Keyboard Shortcuts** — Ctrl+S (save), Ctrl+Shift+A (AI panel)
- [x] **Skeleton Loading** — Beautiful loading states for all data
- [x] **Confetti** — Celebration animation on first note creation
- [x] **Toast Notifications** — Feedback for all actions
- [x] **Empty States** — Helpful illustrations and CTAs

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+
- **PostgreSQL** database (local or cloud)
- **Anthropic API key** (console.anthropic.com)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd peblo-notes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` with your actual values:
   ```env
   DATABASE_URL=postgresql://user:password@localhost:5432/peblo_notes
   JWT_SECRET=your-super-secret-jwt-key-min-32-chars-long-here
   ANTHROPIC_API_KEY=sk-ant-your-key-here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start the dev server**
   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 and create your account!

---

## 📡 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Get current user |

#### POST /api/auth/signup
```json
// Request
{ "name": "John Doe", "email": "john@example.com", "password": "secure123" }

// Response (201)
{ "data": { "id": "...", "name": "John Doe", "email": "john@example.com" }, "error": null, "message": "Account created successfully" }
```

#### POST /api/auth/login
```json
// Request
{ "email": "john@example.com", "password": "secure123" }

// Response (200)
{ "data": { "id": "...", "name": "John Doe", "email": "john@example.com" }, "error": null, "message": "Login successful" }
```

### Notes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/notes` | List notes (with search, filter, sort) |
| POST | `/api/notes` | Create note |
| GET | `/api/notes/[id]` | Get note |
| PATCH | `/api/notes/[id]` | Update note |
| DELETE | `/api/notes/[id]` | Archive note |

#### GET /api/notes
Query params: `search`, `tags` (comma-separated), `sort` (updatedAt or createdAt), `archived` (boolean), `page`, `limit`

```json
// Response (200)
{ "data": { "notes": [...], "total": 42, "page": 1, "totalPages": 1 }, "error": null, "message": "" }
```

#### PATCH /api/notes/[id]
```json
// Request
{ "title": "Updated Title", "content": "<p>Updated content</p>", "tags": ["work", "important"] }

// Response (200)
{ "data": { "id": "...", "title": "Updated Title", "..." : "..." }, "error": null, "message": "Note updated" }
```

### AI

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/notes/[id]/ai` | Generate AI content |

```json
// Request
{ "action": "all" }

// Response (200)
{ "data": { "summary": "...", "action_items": ["..."], "suggested_title": "...", "note": {} }, "error": null, "message": "" }
```

### Sharing

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/notes/[id]/share` | Generate share link |
| GET | `/api/shared/[shareId]` | Get public note |

```json
// POST /api/notes/[id]/share Response
{ "data": { "shareUrl": "http://localhost:3000/shared/abc123", "shareId": "abc123" }, "error": null, "message": "" }
```

---

## 🤖 AI Integration

Peblo Notes uses **Anthropic Claude (claude-sonnet-4-20250514)** for intelligent note analysis:

1. **Summarize** — Generates a 2-3 sentence summary of note content
2. **Extract Actions** — Identifies specific, actionable items from the note
3. **Suggest Title** — Proposes a clear, descriptive title based on content
4. **Analyze All** — Performs all three analyses in a single request

The AI system prompt ensures responses are always valid JSON, concise, and actionable. Results are persisted to the database (`aiSummary`, `aiActions` fields) and displayed in the AI sidebar panel.

---

## 🗄️ Database Schema

```prisma
model User {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  password  String   // bcrypt hashed
  createdAt DateTime @default(now())
  notes     Note[]
}

model Note {
  id          String   @id @default(cuid())
  title       String   @default("Untitled Note")
  content     String   @default("")
  tags        String[] @default([])     // PostgreSQL array
  isArchived  Boolean  @default(false)
  isPublic    Boolean  @default(false)
  shareId     String?  @unique @default(cuid())
  aiSummary   String?
  aiActions   String[] @default([])
  aiUsedCount Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      String
  user        User     @relation(...)
}
```

---

## 📁 Folder Structure

```
peblo-notes/
├── app/
│   ├── (auth)/           # Auth pages (login, signup)
│   ├── (workspace)/      # Protected workspace (dashboard, notes)
│   ├── shared/           # Public shared notes
│   ├── api/              # API routes
│   ├── globals.css       # Global styles + design tokens
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Root redirect
├── components/
│   ├── editor/           # TipTap editor + AI panel
│   ├── notes/            # Note cards, list, search, tags
│   ├── dashboard/        # Stats, charts, tag cloud
│   └── layout/           # Sidebar + TopBar
├── lib/
│   ├── hooks/            # Custom hooks (useAuth, useNotes, useNote, useAI)
│   ├── stores/           # Zustand stores (auth, notes)
│   ├── prisma.ts         # Prisma client singleton
│   ├── auth.ts           # JWT helpers
│   ├── ai.ts             # Anthropic client
│   └── utils.ts          # Utility functions
├── prisma/
│   └── schema.prisma     # Database schema
├── middleware.ts          # Route protection
└── .env.example           # Environment variables template
```

---

## 🎨 Design Decisions

### Why Dark Mode Default?
Modern developer/productivity tools default to dark mode. It reduces eye strain during extended use and looks more premium. Light mode is available via toggle.

### Why TipTap over Other Editors?
TipTap is built on ProseMirror, offering a great balance of power and simplicity. It's extensible, well-maintained, and provides excellent TypeScript support compared to alternatives like Slate or Quill.

### Why Zustand over Redux/Context?
Zustand provides the simplest API for global state management with zero boilerplate. It's framework-agnostic, has excellent TypeScript support, and is much lighter than Redux.

### Why Jose over jsonwebtoken?
The `jose` library is edge-compatible, which is required for Next.js middleware. Traditional `jsonwebtoken` uses Node.js-specific APIs that don't work in Edge Runtime.

### Soft Delete for Notes
Archiving instead of permanent deletion protects users from accidental data loss. The archive feature acts as a recycle bin.

### Client-Side Dashboard Computation
Dashboard metrics are computed client-side from the notes API response rather than a dedicated API endpoint. This simplifies the backend while keeping the feature complete.

---

## 🔮 Future Improvements

- [ ] Realtime collaboration (Liveblocks/Yjs)
- [ ] Export notes as PDF/Markdown
- [ ] Note templates (Meeting Notes, Project Plan, Journal)
- [ ] Drag-and-drop tag management
- [ ] Full-text search with PostgreSQL tsvector
- [ ] Note version history
- [ ] Folder/workspace organization
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers
- [ ] Team workspaces with role-based access

---

## 📸 Screenshots

> Screenshots will be added after first deployment.

---

## 📄 License

MIT License — feel free to use this project as a starting point for your own notes application.

---

Built with love using Next.js, Prisma, TipTap, and Claude AI.

**Peblo Notes — Your AI-powered workspace for ideas**
