"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, List, Search, ArrowUpRight, X } from "lucide-react";
import { lessonsOf, type Shelf } from "@/lib/catalog";
import { useStudy } from "./study";
import { Empty } from "./empty";
import { Guide } from "./header";
import { LessonRows } from "./activity";

export function ShelfView({ shelf }: { shelf: Shelf }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All subjects");
  const [list, setList] = useState(false);
  const { data } = useStudy();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !document.querySelector("dialog[open]") &&
        document.activeElement !== input.current
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  const term = query.trim().toLowerCase();
  const subjects = shelf
    .map((s) => {
      const lessons = s.modules.flatMap((m) => m.lessons);
      const count = lessons.filter((l) => data[l.id]?.completed).length;
      const started = lessons.some((l) => data[l.id]?.started);
      return { ...s, count, total: lessons.length, started };
    })
    .filter(
      (s) =>
        filter === "All subjects" ||
        (filter === "Completed"
          ? s.count === s.total
          : s.started && s.count < s.total),
    );
  const matches = lessonsOf(subjects).filter((l) =>
    [l.subject, l.module, l.title].some((t) => t.toLowerCase().includes(term)),
  );
  return (
    <>
      <div className="page-heading flex flex-wrap items-center justify-between gap-5">
        <h1>Library</h1>
        <label className="search flex items-center gap-2.5">
          <Search size={19} />
          <input
            ref={input}
            aria-label="Search library"
            placeholder="Search library..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setQuery("");
                input.current?.blur();
              }
            }}
          />
          {query ? (
            <button onClick={() => setQuery("")} aria-label="Clear search">
              <X size={17} />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </label>
      </div>
      <div className="tools flex items-center justify-between">
        <div className="filters flex">
          {["All subjects", "In progress", "Completed"].map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        {!term && (
          <div
            className="view-switch flex"
            role="group"
            aria-label="Shelf layout"
          >
            <button
              aria-label="Grid view"
              aria-pressed={!list}
              onClick={() => setList(false)}
            >
              <LayoutGrid size={17} />
            </button>
            <button
              aria-label="List view"
              aria-pressed={list}
              onClick={() => setList(true)}
            >
              <List size={19} />
            </button>
          </div>
        )}
      </div>
      {term ? (
        matches.length ? (
          <LessonRows lessons={matches} />
        ) : (
          <Empty
            title="No matches"
            copy="Try a different subject, module, or lesson."
            search
          >
            <button
              className="accent font-semibold"
              onClick={() => {
                setQuery("");
                setFilter("All subjects");
              }}
            >
              Clear search and filters
            </button>
          </Empty>
        )
      ) : subjects.length ? (
        <div
          className={
            list
              ? "grid gap-4 py-8"
              : "grid gap-5 py-8 md:grid-cols-2 lg:grid-cols-3"
          }
        >
          {subjects.map((s) => (
            <Link href={"/library/" + s.slug} key={s.slug} className="panel shelf-book">
              {s.cover && !list && <Image className="book-cover" alt="" src={s.cover} width={600} height={270} unoptimized/>}
              <div className="flex justify-between">
                <h2>{s.title}</h2>
                <ArrowUpRight size={20} />
              </div>
              <p className="muted my-3">{s.summary}</p>
              <span className="text-sm font-medium">
                {s.modules.length}{" "}
                {s.modules.length === 1 ? "module" : "modules"} · {s.count} of{" "}
                {s.total} lessons complete
              </span>
            </Link>
          ))}
        </div>
      ) : filter === "All subjects" ? (
        <section className="empty">
          <Image
            src="/shelf.png"
            width={1942}
            height={809}
            sizes="(max-width: 540px) 80vw, 420px"
            alt="A fox asleep on a stack of books"
            loading="eager"
            className="fox"
          />
          <h2>The shelves are empty</h2>
          <p>Subjects will appear here as lessons are added.</p>
          <Guide />
        </section>
      ) : (
        <Empty
          title={
            filter === "Completed"
              ? "No completed subjects"
              : "Nothing in progress"
          }
          copy={
            filter === "Completed"
              ? "Finish every lesson in a subject to see it here."
              : "Start a lesson to pick up where you left off."
          }
        >
          <button
            className="accent font-semibold"
            onClick={() => setFilter("All subjects")}
          >
            View all subjects
          </button>
        </Empty>
      )}
    </>
  );
}
