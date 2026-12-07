import { useMemo, useState } from "react";
import { Check, Plus, Trash2 } from "lucide-react";

export default function TaskBoard({ tasks, onAdd, onToggle, onRemove }) {
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("All");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    onAdd(cleanTitle);
    setTitle("");
  }

  // Derived list: no duplicate filteredTasks state is needed.
  const visibleTasks = useMemo(() => {
    if (filter === "Active") return tasks.filter((task) => !task.done);
    if (filter === "Completed") return tasks.filter((task) => task.done);
    return tasks;
  }, [tasks, filter]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">Study tasks</h3>
          <p className="mt-1 text-sm text-slate-500">Task data is owned by App and passed down through props.</p>
        </div>
        <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
          {["All", "Active", "Completed"].map((option) => (
            <button key={option} type="button" onClick={() => setFilter(option)} className={`rounded-md px-2.5 py-1.5 text-xs font-semibold ${filter === option ? "bg-white text-blue-700 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}>{option}</button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2 sm:flex-row">
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Add a study task..." aria-label="New task title" className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500" />
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"><Plus size={16} /> Add task</button>
      </form>

      <div className="mt-4 space-y-2">
        {visibleTasks.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">{tasks.length === 0 ? "No tasks yet." : `No ${filter.toLowerCase()} tasks.`}</p>
        ) : visibleTasks.map((task) => (
          <div key={task.id} className="flex items-center gap-3 rounded-lg border border-slate-100 px-3 py-3">
            <button type="button" onClick={() => onToggle(task.id)} aria-label={task.done ? `Mark ${task.title} active` : `Complete ${task.title}`} className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border ${task.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-transparent hover:border-blue-500"}`}><Check size={14} /></button>
            <span className={`min-w-0 flex-1 text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-700"}`}>{task.title}</span>
            <button type="button" onClick={() => onRemove(task.id)} aria-label={`Remove ${task.title}`} className="rounded-md p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"><Trash2 size={16} /></button>
          </div>
        ))}
      </div>
    </section>
  );
}