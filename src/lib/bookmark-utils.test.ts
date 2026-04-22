import { describe, expect, it } from "vitest";
import type { Bookmark } from "@/src/types/bookmark";
import {
  filterBookmarksByTag,
  hasRequiredBookmarkFields,
  parseTags,
} from "@/src/lib/bookmark-utils";

const now = "2026-04-22T10:00:00.000Z";

const bookmarks: Bookmark[] = [
  {
    id: "1",
    title: "Next.js",
    url: "https://nextjs.org",
    description: "",
    tags: ["frontend", "react"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "2",
    title: "Node.js",
    url: "https://nodejs.org",
    description: "",
    tags: ["backend", "javascript"],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: "3",
    title: "Tailwind",
    url: "https://tailwindcss.com",
    description: "",
    tags: ["frontend", "css"],
    createdAt: now,
    updatedAt: now,
  },
];

describe("bookmark filter logic", () => {
  it("filteren op een bestaande tag werkt", () => {
    const filtered = filterBookmarksByTag(bookmarks, "frontend");
    expect(filtered.map((item) => item.id)).toEqual(["1", "3"]);
  });

  it("'alles' toont alle bookmarks", () => {
    const all = filterBookmarksByTag(bookmarks, null);
    expect(all).toEqual(bookmarks);
  });

  it("tags worden altijd omgezet naar lowercase", () => {
    const tags = parseTags("React, FRONTEND, React, Css");
    expect(tags).toEqual(["react", "frontend", "css"]);
  });

  it("bookmarks worden alleen opgeslagen met verplichte velden", () => {
    expect(hasRequiredBookmarkFields("Google", "https://google.com")).toBe(true);
    expect(hasRequiredBookmarkFields("", "https://google.com")).toBe(false);
    expect(hasRequiredBookmarkFields("Google", "")).toBe(false);
    expect(hasRequiredBookmarkFields("Google", "geen-url")).toBe(false);
  });
});
