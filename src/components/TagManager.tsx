"use client";

import { FormEvent, useState } from "react";

interface TagManagerProps {
  tags: string[];
  onRename: (from: string, to: string) => void;
  onDelete: (tag: string) => void;
}

export function TagManager({ tags, onRename, onDelete }: TagManagerProps) {
  const [fromTag, setFromTag] = useState("");
  const [toTag, setToTag] = useState("");
  const [error, setError] = useState("");
  const canRename = tags.includes(fromTag) && Boolean(toTag.trim());

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fromTag || !tags.includes(fromTag)) {
      setError("Kies eerst een bestaande tag.");
      return;
    }
    if (!toTag.trim()) {
      setError("Vul een nieuwe tagnaam in.");
      return;
    }
    if (fromTag.trim().toLowerCase() === toTag.trim().toLowerCase()) {
      setError("Nieuwe tagnaam is hetzelfde als de huidige tag.");
      return;
    }
    setError("");
    onRename(fromTag, toTag);
    setFromTag("");
    setToTag("");
  };

  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-2 text-lg font-semibold text-slate-800">Tagbeheer</h2>
      {tags.length === 0 ? <p className="text-sm text-slate-500">Geen tags om te beheren.</p> : null}
      <form onSubmit={handleSubmit} className="mb-3 flex flex-col gap-2 sm:flex-row">
        <select value={fromTag} onChange={(e) => setFromTag(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-slate-800">
          <option value="">Kies tag</option>
          {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
        </select>
        <input value={toTag} onChange={(e) => setToTag(e.target.value)} placeholder="Nieuwe tagnaam" className="rounded-lg border border-slate-200 px-3 py-2 text-slate-800" />
        <button
          type="submit"
          disabled={!canRename}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white enabled:hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Hernoem
        </button>
      </form>
      {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <button key={tag} onClick={() => onDelete(tag)} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700 hover:bg-red-100 hover:text-red-700">
            Verwijder {tag}
          </button>
        ))}
      </div>
    </section>
  );
}
