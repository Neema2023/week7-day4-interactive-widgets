import { useState } from "react";
import { Code2, MousePointerClick, Eye, ClipboardList, Users, Lightbulb } from "lucide-react";
import CounterWidget from "./components/CounterWidget.jsx";
import ToggleWidget from "./components/ToggleWidget.jsx";
import ProfileForm from "./components/ProfileForm.jsx";
import TaskBoard from "./components/TaskBoard.jsx";
import TaskSummary from "./components/TaskSummary.jsx";

const initialTasks = [
  { id: "task-1", title: "Revise JSX", done: false },
  { id: "task-2", title: "Practise passing props", done: true },
];

function SectionIntro({ number, title, description, icon }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700">{icon}</span>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">PART {number}</p>
        <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default function App() {
  // Lifted state: App is the single source of truth for the shared task data.
  const [tasks, setTasks] = useState(initialTasks);

  function addTask(title) {
    // Create the ID outside the updater; updater functions should remain pure.
    const newTask = { id: crypto.randomUUID(), title, done: false };
    setTasks((previousTasks) => [...previousTasks, newTask]);
  }

  function toggleTask(targetId) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === targetId ? { ...task, done: !task.done } : task
      )
    );
  }

  function removeTask(targetId) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== targetId)
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-700 text-white"><Code2 size={21} /></span>
            <div>
              <p className="text-sm font-extrabold text-slate-900">React Practice</p>
              <p className="text-xs text-slate-500">State & Event Handling</p>
            </div>
          </div>
          <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold tracking-wide text-blue-700">WEEK 7 · DAY 4</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-12">
        <section className="mb-10 rounded-3xl bg-slate-900 px-6 py-9 text-white sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-300">Classwork · Interactive widgets</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">Make React interactive</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Practise React events, useState, state snapshots, updater functions, immutable updates and lifting state up.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
            {["onClick", "onChange", "onSubmit", "useState", "map()", "filter()"].map((item) => (
              <span key={item} className="rounded-lg bg-white/10 px-3 py-2">{item}</span>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <SectionIntro number="A + B" title="Events, state and counter" description="Compare a normal variable with state, then test +1, -1, Reset and +3." icon={<MousePointerClick size={19} />} />
          <CounterWidget />
        </section>

        <section className="mb-10">
          <SectionIntro number="C" title="Visibility toggle" description="Use boolean state and conditional rendering to show or hide a message." icon={<Eye size={19} />} />
          <ToggleWidget />
        </section>

        <section className="mb-10">
          <SectionIntro number="C" title="Controlled profile form" description="The name, track and checkbox values are controlled by React state." icon={<Users size={19} />} />
          <ProfileForm />
        </section>

        <section className="mb-10">
          <SectionIntro number="D + E" title="Task board and lifted state" description="TaskBoard and TaskSummary stay in sync because App owns the shared tasks state." icon={<ClipboardList size={19} />} />
          <div className="grid gap-4 lg:grid-cols-[1.5fr_0.8fr]">
            <TaskBoard tasks={tasks} onAdd={addTask} onToggle={toggleTask} onRemove={removeTask} />
            <TaskSummary tasks={tasks} />
          </div>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-center gap-2"><Lightbulb size={18} className="text-amber-700" /><h2 className="font-bold text-amber-950">Rules of Hooks</h2></div>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-amber-900">
            <li>Call Hooks at the top level of a React component or custom Hook.</li>
            <li>Do not call Hooks inside conditions, loops, event handlers or nested functions.</li>
            <li>Keep Hook calls in the same order on every render.</li>
          </ul>
        </section>

        <footer className="mt-12 border-t border-slate-200 pt-5 text-xs text-slate-400">
          Week 7 · Day 4 — State & Event Handling with useState
        </footer>
      </main>
    </div>
  );
}