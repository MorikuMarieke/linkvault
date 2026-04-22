import type { Bookmark } from "@/src/types/bookmark";

interface BookmarkItemProps {
  bookmark: Bookmark;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function BookmarkItem({ bookmark, onEdit, onDelete }: BookmarkItemProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-800">{bookmark.title}</h3>
        <div className="flex gap-2">
          <button onClick={() => onEdit(bookmark.id)} className="text-sm font-medium text-blue-600 hover:text-blue-700">Wijzigen</button>
          <button onClick={() => onDelete(bookmark.id)} className="text-sm font-medium text-red-600 hover:text-red-700">Verwijderen</button>
        </div>
      </div>
      {bookmark.description ? <p className="mb-2 text-sm text-slate-600">{bookmark.description}</p> : null}
      <a href={bookmark.url} target="_blank" rel="noreferrer" className="mb-3 block text-sm text-blue-600 hover:text-blue-700">
        {bookmark.url}
      </a>
      <div className="flex flex-wrap gap-2">
        {bookmark.tags.map((tag) => (
          <span key={`${bookmark.id}-${tag}`} className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
