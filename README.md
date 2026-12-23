# Todo App

A clean, responsive todo list application built with Vite, React, TypeScript, and Tailwind CSS. Tasks persist locally in the browser via `localStorage`, so your list survives page reloads.

## Features

- Add, edit (double-click a task), complete, and delete todos
- Filter by **All**, **Active**, or **Completed**
- Live count of remaining items
- "Clear completed" bulk action
- Fully responsive layout with hover/focus states
- Local persistence — no backend or database required

## Project Structure

```
project/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── src/
│   ├── main.tsx            # App entry point
│   ├── App.tsx              # Root component, composes the UI
│   ├── components/
│   │   ├── TodoInput.tsx    # New-todo text input/form
│   │   ├── TodoItem.tsx     # Single todo row (toggle/edit/delete)
│   │   ├── TodoList.tsx     # Renders the list / empty state
│   │   └── FilterBar.tsx    # All/Active/Completed filter + counts
│   ├── hooks/
│   │   └── useTodos.ts      # Todo state, persistence, filtering logic
│   ├── types/
│   │   └── todo.ts          # Shared TypeScript types
│   └── styles/
│       └── index.css        # Tailwind entry + small custom utilities
└── README.md
```

## Setup & Running

Dependencies are installed automatically by the platform. To run manually:

```bash
npm install
npm run dev -- --host 0.0.0.0
```

### Build for production

```bash
npm run build
```

Outputs a static, relatively-pathed bundle to `dist/`, deployable behind any sub-path.

### Preview a production build

```bash
npm run preview
```

## High-Level Design

- **State & persistence**: The `useTodos` hook owns all todo state (`src/hooks/useTodos.ts`). Every change is written to `localStorage` under the `todo-app:todos` key and reloaded on startup, giving simple durable persistence without a backend.
- **Components**: `App.tsx` composes four presentational components — `TodoInput`, `TodoList` (which renders `TodoItem`s), and `FilterBar` — keeping each component focused on a single concern.
- **Styling**: Tailwind CSS utility classes only, with a couple of small custom utilities (`icon-gradient-purple`, `fade-in` animation) defined in `tailwind.config.js` / `index.css`.
- **No backend**: This app only manages client-side state; no server, API, or database is used.

## Usage

1. Type a task into the input field and press **Add** (or Enter).
2. Click the circular checkbox to mark a task complete.
3. Double-click a task's text to edit it inline; press Enter to save or Escape to cancel.
4. Use the filter buttons to view All / Active / Completed tasks.
5. Use **Clear completed** to remove all finished tasks at once.

# Test Merge

# Test Merge

# Test Merge

# Test Merge

# Created a Feature Branch...Pull Changes
