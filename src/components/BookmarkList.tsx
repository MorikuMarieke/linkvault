import type { Bookmark } from "@/src/types/bookmark";
import { BookmarkItem } from "@/src/components/BookmarkItem";

interface BookmarkListProps {
  bookmarks: Bookmark[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export function BookmarkList({ bookmarks, onEdit, onDelete }: BookmarkListProps) {
  if (bookmarks.length === 0) {
    return (
      <section className="rounded-xl bg-white p-6 text-center text-slate-500 shadow-sm">
        Nog geen bookmarks gevonden.
      </section>
    );
  }

  return (
    <section className="space-y-3">
      {bookmarks.map((bookmark) => (
        <BookmarkItem key={bookmark.id} bookmark={bookmark} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </section>
  );
}
