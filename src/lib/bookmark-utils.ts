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

export function filterBookmarksByTag(bookmarks: Bookmark[], activeTag: string | null): Bookmark[] {
  if (!activeTag) {
    return bookmarks;
  }

  const normalizedTag = activeTag.trim().toLowerCase();
  return bookmarks.filter((bookmark) => bookmark.tags.includes(normalizedTag));
}

export function isValidUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function hasRequiredBookmarkFields(title: string, url: string): boolean {
  return Boolean(title.trim()) && isValidUrl(url.trim());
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
    const hasTagToRename = bookmark.tags.includes(from);
    if (!hasTagToRename) {
      return bookmark;
    }

    const tags = bookmark.tags.map((tag) => (tag === from ? to : tag));
    return {
      ...bookmark,
      tags: Array.from(new Set(tags)),
      updatedAt: new Date().toISOString(),
    };
  });
}

export function removeTagFromBookmarks(bookmarks: Bookmark[], tagToRemove: string): Bookmark[] {
  const normalizedTag = tagToRemove.trim().toLowerCase();
  if (!normalizedTag) return bookmarks;

  return bookmarks.map((bookmark) => {
    const tags = bookmark.tags.filter((tag) => tag !== normalizedTag);
    if (tags.length === bookmark.tags.length) {
      return bookmark;
    }

    return {
      ...bookmark,
      tags,
      updatedAt: new Date().toISOString(),
    };
  });
}
