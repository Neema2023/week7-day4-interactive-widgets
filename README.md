# Week 7 - Day 4: State & Event Handling with useState

Complete React + Vite + Tailwind CSS project based on Derrick Mugisha's class notes and the 75-minute classwork.

## Classwork included

- **Part A – Events and state:** event handlers, a regular variable demonstration, and why `onClick={handler}` differs from `onClick={handler()}`.
- **Part B – Counter:** +1, -1, Reset and +3; the count never drops below zero; updater functions are used.
- **Part C – Toggle and form:** show/hide with boolean state and conditional rendering; controlled name, track select and availability checkbox; validation and `preventDefault`.
- **Part D – Task array:** add, complete, remove, stable IDs and keys, immutable spread/map/filter updates, and empty state.
- **Part E – Lift state:** tasks live in `App`; `TaskBoard` receives tasks and callbacks; `TaskSummary` derives total, completed and remaining counts.
- **Optional challenge:** All, Active and Completed filters are derived from tasks, not stored as duplicate state.

## Run on Windows CMD / PowerShell

1. Extract the ZIP.
2. Open the `week7-day4-interactive-widgets` folder in VS Code.
3. Open a terminal in that folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the localhost URL shown in the terminal (usually `http://localhost:5173`).

Check the production build:

```bash
npm run build
```

## Project structure

```text
src/
  components/
    CounterWidget.jsx
    ToggleWidget.jsx
    ProfileForm.jsx
    TaskBoard.jsx
    TaskSummary.jsx
  App.jsx
  index.css
  main.jsx
```

## Important concepts

- State is a component's memory. Calling a setter schedules a render; it does not change the value captured by the current render.
- Use `setCount(current => current + 1)` when the next value depends on previous state.
- Treat state as read-only. Create new objects and arrays using spread, `map` and `filter`.
- Keep shared tasks in the closest common parent (`App`) and pass data and callbacks down.
- Call Hooks at the top level of React components or custom Hooks, never inside conditions, loops or event handlers.
