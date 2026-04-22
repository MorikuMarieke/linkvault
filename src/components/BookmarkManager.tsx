"use client";

import { FormEvent, useMemo, useState } from "react";
import { BookmarkForm, type BookmarkFormValues } from "@/src/components/BookmarkForm";
import { BookmarkList } from "@/src/components/BookmarkList";
import { TagFilter } from "@/src/components/TagFilter";
import { TagManager } from "@/src/components/TagManager";
import {
  filterBookmarksByTag,
  getAllTags,
  hasRequiredBookmarkFields,
  parseTags,
  removeTagFromBookmarks,
  renameTagInBookmarks,
} from "@/src/lib/bookmark-utils";
import type { Bookmark } from "@/src/types/bookmark";

const initialForm: BookmarkFormValues = { url: "", title: "", description: "", tagsInput: "" };

export function BookmarkManager() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState<BookmarkFormValues>(initialForm);

  const allTags = useMemo(() => getAllTags(bookmarks), [bookmarks]);
  const filtered = useMemo(
    () => filterBookmarksByTag(bookmarks, activeTag),
    [activeTag, bookmarks],
  );

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUrl = form.url.trim();
    const trimmedTitle = form.title.trim();
    const trimmedDescription = form.description.trim();

    if (!hasRequiredBookmarkFields(trimmedTitle, trimmedUrl)) {
      return setError("Vul een geldige URL en titel in.");
    }
    setError("");
    const now = new Date().toISOString();
    const payload = {
      url: trimmedUrl,
      title: trimmedTitle,
      description: trimmedDescription,
      tags: parseTags(form.tagsInput),
      updatedAt: now,
    };

    if (editingId) {
      setBookmarks((current) => current.map((item) => (item.id === editingId ? { ...item, ...payload } : item)));
    } else {
      setBookmarks((current) => [{ id: crypto.randomUUID(), createdAt: now, ...payload }, ...current]);
    }
    resetForm();
  };

  const handleEdit = (id: string) => {
    const bookmark = bookmarks.find((item) => item.id === id);
    if (!bookmark) return;
    setEditingId(id);
    setForm({ url: bookmark.url, title: bookmark.title, description: bookmark.description, tagsInput: bookmark.tags.join(", ") });
  };

  const handleDelete = (id: string) => {
    setBookmarks((current) => current.filter((item) => item.id !== id));
    if (editingId === id) resetForm();
  };

  const handleRenameTag = (from: string, to: string) => {
    const renamed = renameTagInBookmarks(bookmarks, from, to);
    setBookmarks(renamed);
    if (activeTag === from.trim().toLowerCase()) setActiveTag(to.trim().toLowerCase() || null);
  };

  const handleDeleteTag = (tag: string) => {
    setBookmarks((current) => removeTagFromBookmarks(current, tag));
    if (activeTag === tag) setActiveTag(null);
  };

  return (
    <main className="mx-auto w-full max-w-5xl space-y-4 px-4 py-8 md:px-8">
      <h1 className="text-2xl font-bold text-slate-800">LinkVault</h1>
      <BookmarkForm values={form} isEditing={Boolean(editingId)} error={error} onChange={(field, value) => setForm((f) => ({ ...f, [field]: value }))} onSubmit={handleSubmit} onCancelEdit={resetForm} />
      <TagFilter tags={allTags} activeTag={activeTag} onSelect={setActiveTag} />
      <TagManager tags={allTags} onRename={handleRenameTag} onDelete={handleDeleteTag} />
      <BookmarkList bookmarks={filtered} onEdit={handleEdit} onDelete={handleDelete} />
    </main>
  );
}
