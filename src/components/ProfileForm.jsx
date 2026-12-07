import { useState } from "react";

const initialForm = { name: "", track: "Frontend", available: false };

export default function ProfileForm() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setForm((previousForm) => ({
      ...previousForm,
      [name]: type === "checkbox" ? checked : value,
    }));
    setMessage("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!form.name.trim()) {
      setMessage("Please enter your name before saving.");
      return;
    }

    setMessage(`Saved ${form.name.trim()} (${form.track}). Availability: ${form.available ? "Available" : "Not available"}.`);
  }

  return (
    <div className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-2 sm:p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="profile-name" className="mb-1.5 block text-sm font-semibold text-slate-700">Full name</label>
          <input id="profile-name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" />
        </div>
        <div>
          <label htmlFor="profile-track" className="mb-1.5 block text-sm font-semibold text-slate-700">Learning track</label>
          <select id="profile-track" name="track" value={form.track} onChange={handleChange} className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500">
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
          </select>
        </div>
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" name="available" checked={form.available} onChange={handleChange} className="h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-500" />
          Available for projects
        </label>
        <button type="submit" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">Save profile</button>
      </form>

      <div className="rounded-xl bg-slate-50 p-5">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Live state preview</p>
        <p className="mt-3 text-xl font-extrabold text-slate-900">{form.name || "Your name"}</p>
        <p className="mt-1 text-sm text-slate-600">{form.track}</p>
        <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${form.available ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>{form.available ? "Available" : "Not available"}</span>
        <p role="status" className={`mt-4 text-sm font-medium ${message.startsWith("Please") ? "text-amber-700" : "text-emerald-700"}`}>{message || "Complete the form and submit to save."}</p>
      </div>
    </div>
  );
}