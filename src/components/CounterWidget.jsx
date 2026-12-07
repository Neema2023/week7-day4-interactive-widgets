import { useState } from "react";

export default function CounterWidget() {
  const [count, setCount] = useState(0);
  const [snapshotNote, setSnapshotNote] = useState("Click the snapshot demo to see why the current handler keeps its old value.");

  // This ordinary variable is recreated as 0 on every render.
  let ordinaryCount = 0;

  function handleOrdinaryClick() {
    ordinaryCount += 1;
    console.log("Ordinary variable value:", ordinaryCount);
    // This does not request a React re-render.
  }

  function handleSnapshotClick() {
    const currentSnapshot = count;
    setCount((previous) => previous + 1);
    setSnapshotNote(
      `This handler read ${currentSnapshot}. Calling the setter schedules a future render with ${currentSnapshot + 1}; it does not change this handler's snapshot.`
    );
  }

  function increaseByThree() {
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
    setCount((previous) => previous + 1);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">State counter</p>
        <p className="my-5 text-center text-6xl font-extrabold tabular-nums text-slate-900">{count}</p>
        <div className="flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => setCount((previous) => Math.max(0, previous - 1))} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">-1</button>
          <button type="button" onClick={() => setCount((previous) => previous + 1)} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">+1</button>
          <button type="button" onClick={increaseByThree} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">+3</button>
          <button type="button" onClick={() => setCount(0)} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Reset</button>
        </div>
        <button type="button" onClick={handleSnapshotClick} className="mt-4 w-full rounded-lg bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">Update and explain snapshot</button>
        <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-600">{snapshotNote}</p>
      </article>

      <article className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Regular variable demonstration</p>
        <p className="mt-3 text-sm leading-6 text-slate-600">Click the button and check the browser console. The local variable changes, but the UI does not update because it is not React state.</p>
        <button type="button" onClick={handleOrdinaryClick} className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">Increase ordinary variable</button>
        <div className="mt-4 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-900">A regular variable is recreated when the component renders. State is remembered by React between renders.</div>
        <div className="mt-4 rounded-lg bg-slate-50 p-3 font-mono text-xs text-slate-600">setCount(previous =&gt; previous + 1)</div>
      </article>
    </div>
  );
}