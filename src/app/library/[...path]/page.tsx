import { notFound } from "next/navigation";
import Link from "next/link";
import { library } from "@library/index";
import { catalog, lessonsOf } from "@/lib/catalog";
import { LessonRows, Save } from "@/components/activity";
import { Finish, Recall } from "@/components/reader";

export async function generateMetadata({
  params,
}: PageProps<"/library/[...path]">) {
  const [s, m, l] = (await params).path;
  const subject = library.find((x) => x.slug === s);
  const mod = subject?.modules.find((x) => x.slug === m);
  const entry = l ? mod?.lessons.find((x) => x.slug === l) : m ? mod : subject;
  return { title: entry?.title };
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/library/[...path]">) {
  const { path } = await params;
  const [s, m, l] = path;
  const subject = library.find((x) => x.slug === s);
  if (!subject || path.length > 3) notFound();
  const base = "/library/" + s;
  if (!m)
    return (
      <article className="reader">
        <Link href="/">← Library</Link>
        <h1>{subject.title}</h1>
        <p>{subject.summary}</p>
        {subject.modules.map((mod) => (
          <Link
            className="panel block mt-5"
            key={mod.slug}
            href={base + "/" + mod.slug}
          >
            <h2>{mod.title}</h2>
            <p>{mod.goal}</p>
          </Link>
        ))}
      </article>
    );
  const mod = subject.modules.find((x) => x.slug === m);
  if (!mod) notFound();
  if (!l)
    return (
      <article className="reader">
        <Link href={base}>← {subject.title}</Link>
        <h1>{mod.title}</h1>
        <p>{mod.goal}</p>
        <LessonRows
          lessons={lessonsOf(catalog([{ ...subject, modules: [mod] }]))}
        />
      </article>
    );
  const index = mod.lessons.findIndex((x) => x.slug === l);
  const lesson = mod.lessons[index];
  if (!lesson) notFound();
  const id = path.join("/");
  const next = mod.lessons[index + 1];
  const nextModule = subject.modules[subject.modules.indexOf(mod) + 1];
  const review = (await searchParams).review === "1";
  return (
    <article key={id} className="reader">
      <div className="flex items-center justify-between">
        <Link href={base + "/" + m}>← {mod.title}</Link>
        <Save id={id} />
      </div>
      <p className="muted mt-6 text-sm">
        Lesson {index + 1} of {mod.lessons.length} · {lesson.minutes} min
      </p>
      <h1>{lesson.title}</h1>
      {review ? (
        <>
          <Recall id={id} recall={lesson.recall} review />
          <Link href={"/library/" + id}>Revisit lesson →</Link>
        </>
      ) : (
        <>
          <div className="prose">
            <lesson.Body />
          </div>
          <h2>Try it yourself</h2>
          <p>{lesson.practice}</p>
          <Recall id={id} recall={lesson.recall} />
          <h2>Further reading</h2>
          {lesson.sources.map((source) => (
            <p key={source.url}>
              <a className="underline" href={source.url}>
                {source.title}
              </a>{" "}
              — {source.note}
            </p>
          ))}
          <div className="flex flex-wrap gap-4 justify-between items-center mt-10">
            <Finish
              id={id}
              lessons={mod.lessons.map((x) => [s, m, x.slug].join("/"))}
            />
            {next ? (
              <Link href={base + "/" + m + "/" + next.slug}>
                Next · {next.title} →
              </Link>
            ) : nextModule ? (
              <Link href={base + "/" + nextModule.slug}>
                Next module · {nextModule.title} →
              </Link>
            ) : (
              <Link href={base}>Back to {subject.title} →</Link>
            )}
          </div>
        </>
      )}
    </article>
  );
}
