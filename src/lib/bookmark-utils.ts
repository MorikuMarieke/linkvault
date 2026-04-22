import type { Bookmark } from "@/src/types/bookmark";

export function parseTags(input: string): string[] {
  return Array.from(
    new Set(
      input
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
    ),
  );
}

export function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function getAllTags(bookmarks: Bookmark[]): string[] {
  const tags = bookmarks.flatMap((bookmark) => bookmark.tags);
  return Array.from(new Set(tags)).sort((a, b) => a.localeCompare(b));
}

export function renameTagInBookmarks(
  bookmarks: Bookmark[],
  fromTag: string,
  toTag: string,
): Bookmark[] {
  const from = fromTag.trim().toLowerCase();
  const to = toTag.trim().toLowerCase();
  if (!from || !to || from === to) return bookmarks;

  return bookmarks.map((bookmark) => {
    const tags = bookmark.tags.map((tag) => (tag === from ? to : tag));
    return { ...bookmark, tags: Array.from(new Set(tags)), updatedAt: new Date().toISOString() };
  });
}

export function removeTagFromBookmarks(bookmarks: Bookmark[], tagToRemove: string): Bookmark[] {
  const normalizedTag = tagToRemove.trim().toLowerCase();
  if (!normalizedTag) return bookmarks;

  return bookmarks.map((bookmark) => ({
    ...bookmark,
    tags: bookmark.tags.filter((tag) => tag !== normalizedTag),
    updatedAt: new Date().toISOString(),
  }));
}
