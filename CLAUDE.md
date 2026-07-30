# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server (default http://localhost:5173)
npm run build     # TypeScript check (tsc -b) + Vite production build → dist/
npm run preview   # Preview production build locally
```

## Architecture

- **Stack**: React 19 + TypeScript 5.9 + Vite 7, zero external dependencies beyond React
- **Styling**: CSS Modules for components (`*.module.css`), global design tokens in `src/index.css` (`:root` CSS custom properties)
- **State**: React Context + `useReducer` in `src/context/TodoContext.tsx` — all task CRUD flows through a single reducer
- **Persistence**: `localStorage` key `'muji-todo-tasks'`, loaded on init and synced via `useEffect` on every `state.tasks` change
- **Data model** (`src/types/index.ts`): `Task { id, text, completed, priority, createdAt }` — `Priority` is `'high' | 'medium' | 'low'`, `FilterType` is `'all' | 'active' | 'completed'`

### State flow

Every component that needs state calls `useTodo()` → returns `{ state, dispatch }`. No prop drilling — leaf components like `TaskItem` read context directly.

- `ADD_TASK` — creates task with `Date.now()` id, current `selectedPriority`, prepends to array
- `TOGGLE_TASK` / `DELETE_TASK` / `CLEAR_COMPLETED` — operate by `id` or filter
- `SET_FILTER` / `SET_PRIORITY` — UI-only state, not persisted

### Delete animation

`TaskItem` owns a local `isRemoving` state. On delete click: `isRemoving = true` → CSS `.removing` (opacity/translateX 300ms) → `setTimeout(300)` → dispatch `DELETE_TASK`. The 300ms constant is in `TaskItem.tsx`.

### CSS Module cross-component hover

`TaskItem` passes `visible` prop to `DeleteButton` based on `onMouseEnter`/`onMouseLeave` — this avoids the CSS Modules parent-child scoping problem where `.taskItem:hover .btnDelete` can't work across module boundaries.

### Design

Bullet journal (手账) aesthetic: pastel palette, dot-grid background (radial-gradient), rounded cards with soft shadows, ZCOOL KuaiLe display font for the header. All design tokens are CSS custom properties in `src/index.css :root`.

