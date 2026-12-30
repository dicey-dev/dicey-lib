import type { ComponentType } from "react";

type Entry = { slug: string; title: string };
export type Lesson = Entry & {
  minutes: number;
  Body: ComponentType;
  practice: string;
  solution?: string;
  takeaway?: string;
  dive?: {title:string; minutes:number; Body: ComponentType};
  recall: { question: string; explanation: string };
  sources: { title: string; url: string; note: string }[];
};
export type Module = Entry & { goal: string; lessons: Lesson[] };
export type Subject = Entry & { summary: string; cover?: string; Roadmap?: ComponentType; modules: Module[] };

function validate(entries: Entry[]) {
  const seen = new Set<string>();
  for (const { slug, title } of entries) {
    if (
      !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ||
      seen.has(slug) ||
      !title.trim()
    )
      throw new Error(`Invalid or duplicate entry: ${slug}`);
    seen.add(slug);
  }
}

function httpsUrl(url: string) {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}
function problem(l: Lesson) {
  if (l.dive && (!l.dive.title.trim() || !l.dive.Body || !Number.isInteger(l.dive.minutes) || l.dive.minutes < 1)) return "dive needs a title, body and positive whole minutes";
  if (!l.Body) return "Body is missing";
  if (!Number.isInteger(l.minutes) || l.minutes < 1)
    return "minutes must be a positive whole number";
  if (!l.practice.trim()) return "practice is empty";
  if (!l.recall.question.trim() || !l.recall.explanation.trim())
    return "recall needs a question and explanation";
  if (!l.sources.length) return "at least one source is required";
  if (
    l.sources.some((s) => !s.title.trim() || !s.note.trim() || !httpsUrl(s.url))
  )
    return "sources need a title, note, and https URL";
  if (new Set(l.sources.map((s) => s.url)).size !== l.sources.length)
    return "source URLs must be unique";
}

// Only send navigation data to the browser. The reader renders each Body on demand.
export function catalog(subjects: Subject[]) {
  validate(subjects);
  return subjects.map(({ slug, title, summary, cover, modules }) => {
    validate(modules);
    if (!summary.trim()) throw new Error(`No summary in ${slug}`);
    if (!modules.length) throw new Error(`No modules in ${slug}`);
    return {
      slug,
      title,
      summary,
      ...(cover && {cover}),
      modules: modules.map((m) => {
        validate(m.lessons);
        if (!m.goal.trim()) throw new Error(`No goal in ${slug}/${m.slug}`);
        if (!m.lessons.length)
          throw new Error(`No lessons in ${slug}/${m.slug}`);
        return {
          slug: m.slug,
          title: m.title,
          goal: m.goal,
          lessons: m.lessons.map((l) => {
            const id = [slug, m.slug, l.slug].join("/");
            const issue = problem(l);
            if (issue) throw new Error(`Incomplete lesson ${id}: ${issue}`);
            return { id, title: l.title, minutes: l.minutes };
          }),
        };
      }),
    };
  });
}
export type Shelf = ReturnType<typeof catalog>;
export function lessonsOf(shelf: Shelf) {
  return shelf.flatMap((s) =>
    s.modules.flatMap((m) =>
      m.lessons.map((l) => ({ ...l, subject: s.title, module: m.title })),
    ),
  );
}
