export default function TaskSummary({ tasks }) {
  const completed = tasks.filter((task) => task.done).length;
  const remaining = tasks.length - completed;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <h3 className="font-bold text-slate-900">Task summary</h3>
      <p className="mt-1 text-sm text-slate-500">Derived from the shared tasks array.</p>
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between rounded-lg bg-slate-50 p-3"><span className="text-sm text-slate-600">Total</span><strong className="text-lg text-slate-900">{tasks.length}</strong></div>
        <div className="flex items-center justify-between rounded-lg bg-emerald-50 p-3"><span className="text-sm text-emerald-700">Completed</span><strong className="text-lg text-emerald-700">{completed}</strong></div>
        <div className="flex items-center justify-between rounded-lg bg-blue-50 p-3"><span className="text-sm text-blue-700">Remaining</span><strong className="text-lg text-blue-700">{remaining}</strong></div>
      </div>
      <p className="mt-5 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-500">App owns the tasks state. TaskBoard calls parent callbacks; TaskSummary receives the latest tasks prop.</p>
    </aside>
  );
}