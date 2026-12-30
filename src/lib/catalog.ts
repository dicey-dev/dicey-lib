import type { ComponentType } from "react";

type Entry = { slug: string; title: string };
export type TermDefinition = {
  slug: string;
  term: string;
  summary: string;
  formula?: string;
  lesson?: string;
  lessonLabel?: string;
  Body?: ComponentType;
};
export type ResolvedTerm = {
  slug: string;
  term: string;
  summary: string;
  formula?: string;
  href?: string;
  linkLabel?: string;
  isGlossaryPage?: boolean;
};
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
export type Subject = Entry & {
  summary: string;
  cover?: string;
  Roadmap?: ComponentType;
  glossary?: TermDefinition[];
  modules: Module[];
};

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function validate(entries: Entry[]) {
  const seen = new Set<string>();
  for (const { slug, title } of entries) {
    if (!SLUG_RE.test(slug) || seen.has(slug) || !title.trim())
      throw new Error(`Invalid or duplicate entry: ${slug}`);
    seen.add(slug);
  }
}

function validateGlossary(subject: Subject) {
  if (!subject.glossary) return;
  const seen = new Set<string>();
  const lessonPaths = new Map<string, string>();
  for (const mod of subject.modules) {
    for (const l of mod.lessons) {
      lessonPaths.set(`${mod.slug}/${l.slug}`, l.title);
      if (l.dive) lessonPaths.set(`${mod.slug}/${l.slug}/deeper`, l.dive.title);
    }
  }
  for (const entry of subject.glossary) {
    if (
      !SLUG_RE.test(entry.slug) ||
      seen.has(entry.slug) ||
      !entry.term.trim() ||
      !entry.summary.trim()
    )
      throw new Error(
        `Invalid or duplicate glossary term in ${subject.slug}: ${entry.slug}`,
      );
    seen.add(entry.slug);
    if (
      entry.lesson &&
      !entry.lesson.startsWith("/library/") &&
      !lessonPaths.has(entry.lesson)
    )
      throw new Error(
        `Unknown glossary lesson target in ${subject.slug}/${entry.slug}: ${entry.lesson}`,
      );
  }
}

export function resolveGlossary(subject: Subject): Record<string, ResolvedTerm> {
  if (!subject.glossary?.length) return {};
  const lessonTitles = new Map<string, string>();
  for (const mod of subject.modules) {
    for (const l of mod.lessons) {
      lessonTitles.set(`${mod.slug}/${l.slug}`, l.title);
      if (l.dive) lessonTitles.set(`${mod.slug}/${l.slug}/deeper`, l.dive.title);
    }
  }
  const map: Record<string, ResolvedTerm> = {};
  for (const entry of subject.glossary) {
    let href: string | undefined;
    let linkLabel: string | undefined;
    let isGlossaryPage = false;
    if (entry.Body) {
      href = `/library/${subject.slug}/glossary/${entry.slug}`;
      linkLabel = entry.lessonLabel ?? "Explore visually";
      isGlossaryPage = true;
    } else if (entry.lesson) {
      href = entry.lesson.startsWith("/library/")
        ? entry.lesson
        : `/library/${subject.slug}/${entry.lesson}`;
      linkLabel =
        entry.lessonLabel ??
        lessonTitles.get(entry.lesson) ??
        "See visual lesson";
      isGlossaryPage = href.includes("/glossary/");
    }
    map[entry.slug] = {
      slug: entry.slug,
      term: entry.term,
      summary: entry.summary,
      ...(entry.formula && { formula: entry.formula }),
      ...(href && { href }),
      ...(linkLabel && { linkLabel }),
      ...(isGlossaryPage && { isGlossaryPage }),
    };
  }
  return map;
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
  return subjects.map((subject) => {
    const { slug, title, summary, cover, modules } = subject;
    validate(modules);
    if (modules.some((m) => m.slug === "glossary"))
      throw new Error(`Reserved module slug "glossary" in ${slug}`);
    if (!summary.trim()) throw new Error(`No summary in ${slug}`);
    if (!modules.length) throw new Error(`No modules in ${slug}`);
    validateGlossary(subject);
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
