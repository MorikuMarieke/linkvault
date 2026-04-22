interface TagFilterProps {
  tags: string[];
  activeTag: string | null;
  onSelect: (tag: string | null) => void;
}

export function TagFilter({ tags, activeTag, onSelect }: TagFilterProps) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800">Filter op tags</h2>
        <button onClick={() => onSelect(null)} className="text-sm font-medium text-blue-600 hover:text-blue-700">
          Alles
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.length === 0 ? <p className="text-sm text-slate-500">Nog geen tags beschikbaar.</p> : null}
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onSelect(tag)}
            className={`rounded-full px-3 py-1 text-sm ${activeTag === tag ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}
          >
            {tag}
          </button>
        ))}
      </div>
    </section>
  );
}
