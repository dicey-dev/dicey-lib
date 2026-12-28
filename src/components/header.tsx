"use client";
import {
  BookOpen,
  Bookmark,
  ChartNoAxesColumn,
  Moon,
  Sun,
  LibraryBig,
  CircleHelp,
  X,
  Brain,
  Layers,
  PencilLine,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";

export function Header({ account }: { account: React.ReactNode }) {
  const path = usePathname();
  return (
    <header className="masthead">
      <div className="wrap flex items-center justify-between">
        <Link
          href="/"
          aria-label="Dicey Library home"
          className="brand inline-flex items-center gap-2.5"
        >
          <svg
            aria-hidden="true"
            width="36"
            height="36"
            viewBox="0 0 40 40"
            fill="var(--accent)"
          >
            <path d="M2 10q8-1 16.6 5v21Q11 31 2 31zm36 0q-8-1-16.6 5v21Q29 31 38 31z" />
            <path d="M20 0q1 6 6.5 6.5Q21 7.5 20 13 19 7.5 13.5 6.5 19 6 20 0" />
          </svg>
          <span>Dicey Library</span>
        </Link>
        <nav aria-label="Main" className="flex items-stretch">
          {(
            [
              ["/", "Library", LibraryBig],
              ["/bookmarks", "Bookmarks", Bookmark],
              ["/progress", "Progress", ChartNoAxesColumn],
            ] as const
          ).map(([href, name, Icon]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                path === href || (href === "/" && path.startsWith("/library/"))
                  ? "page"
                  : undefined
              }
            >
              <Icon size={18} />
              {name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            className="symbol theme"
            aria-label="Toggle light and dark mode"
            onClick={() => {
              const dark = document.documentElement.classList.toggle("dark");
              try {
                localStorage.setItem("dicey:theme", dark ? "dark" : "light");
              } catch {}
            }}
          >
            <Moon size={20} />
            <Sun size={20} />
          </button>
          {account}
        </div>
      </div>
    </header>
  );
}

export function Guide() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="guide inline-flex items-center gap-2"
        onClick={() => dialog.current?.showModal()}
      >
        <CircleHelp size={17} />
        How it works
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="guide-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="p-6 sm:p-9">
          <div className="flex items-center justify-between mb-6">
            <h2 id="guide-title">How it works</h2>
            <button
              className="symbol"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {(
            [
              [
                Layers,
                "Pick a subject",
                "Each subject has focused modules built around a clear goal. Open a module to move through its lessons in order.",
              ],
              [
                PencilLine,
                "Play with the idea",
                "Pause to make a prediction, experiment with the interactive visual, and try the idea yourself on a fresh problem.",
              ],
              [
                Brain,
                "Recall it later",
                "Mark a lesson complete when you finish. Progress brings back a short memory prompt two days later and weekly after that so the idea sticks.",
              ],
              [
                BookOpen,
                "Keep your place",
                "Bookmark any lesson you want to revisit. Guest progress stays right in this browser, and signing in before you study syncs new activity across devices.",
              ],
            ] as const
          ).map(([Icon, title, body]) => (
            <section key={title} className="flex gap-4 mt-5">
              <Icon size={21} className="accent shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="muted mt-1">{body}</p>
              </div>
            </section>
          ))}
        </div>
      </dialog>
    </>
  );
}
