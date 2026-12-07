import { useState } from "react";

export default function ToggleWidget() {
  const [visible, setVisible] = useState(true);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">Visibility toggle</h3>
          <p className="mt-1 text-sm text-slate-500">Current state: <strong>{String(visible)}</strong></p>
        </div>
        <button type="button" onClick={() => setVisible((current) => !current)} className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
          {visible ? "Hide message" : "Show message"}
        </button>
      </div>
      {visible && <p className="mt-4 rounded-lg bg-blue-50 p-4 text-sm font-medium text-blue-800">Welcome to React state! This message is conditionally rendered.</p>}
    </section>
  );
}