import { notFound } from "next/navigation";
import Link from "next/link";
import { library } from "@library/index";
import { catalog, lessonsOf } from "@/lib/catalog";
import { LessonRows, Save } from "@/components/activity";
import { Finish, Recall } from "@/components/reader";

export async function generateMetadata({
  params,
}: PageProps<"/library/[...path]">) {
  const [s, m, l, extra] = (await params).path;
  const subject = library.find((x) => x.slug === s);
  const mod = subject?.modules.find((x) => x.slug === m);
  const lesson = mod?.lessons.find((x)=>x.slug===l);
  const entry = extra==="deeper"?lesson?.dive:l?lesson:m?mod:subject;
  return { title: entry?.title };
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/library/[...path]">) {
  const { path } = await params;
  const [s, m, l] = path;
  const subject = library.find((x) => x.slug === s);
  if (!subject || path.length > 4) notFound();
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
            <span className="text-sm muted">{mod.lessons.length} lessons · {mod.lessons.reduce((total,l)=>total+l.minutes,0)} min</span>
          </Link>
        ))}
        {subject.Roadmap && <subject.Roadmap/>}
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
        <p className="muted text-sm mt-3 mb-4">{mod.lessons.length} lessons · {mod.lessons.reduce((total,l)=>total+l.minutes,0)} min</p>
        <LessonRows
          lessons={lessonsOf(catalog([{ ...subject, modules: [mod] }]))}
        />
      </article>
    );
  const index = mod.lessons.findIndex((x) => x.slug === l);
  const lesson = mod.lessons[index];
  if (!lesson) notFound();
  const id = path.slice(0,3).join("/");
  if (path.length===4){
    if(path[3]!=="deeper"||!lesson.dive)notFound();
    const {title, minutes, Body} = lesson.dive;
    return <article className="reader">
      <Link href={"/library/"+id+"#takeaway"}>← {lesson.title}</Link>
      <p className="muted mt-7 text-sm">Optional deep dive · {minutes} min</p>
      <h1>{title}</h1>
      <div className="prose"><Body/></div>
      <Link className="mt-8 block" href={"/library/"+id+"#takeaway"}>Return to the lesson →</Link>
    </article>
  }
  const next = mod.lessons[index + 1];
  const nextModule = subject.modules[subject.modules.indexOf(mod) + 1];
  const review = (await searchParams).review === "1";
  return (
    <article key={id} className="reader">
      <div className="flex items-center justify-between">
        <Link href={base + "/" + m}>← {mod.title}</Link>
        <Save id={id} />
      </div>
      <div className="flex mt-7 gap-1.5" aria-hidden="true">
       {mod.lessons.map((l,i)=><span key={l.slug} className="grow h-1 rounded-full" style={{background: i<=index?"var(--line)":"var(--border)"}}/>)}
       </div>
       <p className="muted mt-4 text-sm">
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
          {lesson.takeaway && <section id="takeaway" className="takeaway">
            <h2>In brief</h2><p>{lesson.takeaway}</p>
            {lesson.dive && <Link href={"/library/"+id+"/deeper"}>Go deeper · {lesson.dive.title} ({lesson.dive.minutes} min) →</Link>}
          </section>}
          <h2>Try it yourself</h2>
          <p>{lesson.practice}</p>
          {lesson.solution && <details className="solution">
            <summary>Compare your reasoning</summary>
            <p>{lesson.solution}</p>
          </details>}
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
          <div className="flex flex-wrap gap-4 justify-between items-center mt-10 border-t border-[var(--border)] pt-6">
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
