"use client";

import { FormEvent } from "react";

export interface BookmarkFormValues {
  url: string;
  title: string;
  description: string;
  tagsInput: string;
}

interface BookmarkFormProps {
  values: BookmarkFormValues;
  isEditing: boolean;
  error: string;
  onChange: (field: keyof BookmarkFormValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onCancelEdit: () => void;
}

export function BookmarkForm(props: BookmarkFormProps) {
  const { values, isEditing, error, onChange, onSubmit, onCancelEdit } = props;

  return (
    <form onSubmit={onSubmit} className="space-y-3 rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-800">{isEditing ? "Bookmark wijzigen" : "Bookmark toevoegen"}</h2>
      <input value={values.url} onChange={(e) => onChange("url", e.target.value)} placeholder="https://..." className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-600 focus:outline-none" />
      <input value={values.title} onChange={(e) => onChange("title", e.target.value)} placeholder="Titel" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-600 focus:outline-none" />
      <textarea value={values.description} onChange={(e) => onChange("description", e.target.value)} placeholder="Beschrijving (optioneel)" maxLength={280} className="min-h-20 w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-600 focus:outline-none" />
      <input value={values.tagsInput} onChange={(e) => onChange("tagsInput", e.target.value)} placeholder="tags, komma, gescheiden" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-slate-800 focus:border-blue-600 focus:outline-none" />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          {isEditing ? "Opslaan" : "Toevoegen"}
        </button>
        {isEditing ? <button type="button" onClick={onCancelEdit} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">Annuleren</button> : null}
      </div>
    </form>
  );
}
