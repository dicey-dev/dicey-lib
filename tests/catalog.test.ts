import assert from "node:assert/strict";
import test from "node:test";
import {
  catalog,
  lessonsOf,
  resolveGlossary,
  type Lesson,
  type Subject,
} from "../src/lib/catalog";

// Test-only content. Nothing here is added to library/.
function lesson(change: Partial<Lesson> = {}): Lesson {
  return {
    slug: "one",
    title: "One",
    minutes: 5,
    Body: () => null,
    practice: "Try it.",
    recall: { question: "Why?", explanation: "Because." },
    sources: [
      { title: "Source", url: "https://example.com/", note: "Background" },
    ],
    ...change,
  };
}
function subject(lessons = [lesson()], change: Partial<Subject> = {}): Subject {
  return {
    slug: "test",
    title: "Test",
    summary: "Summary",
    modules: [{ slug: "module", title: "Module", goal: "Goal", lessons }],
    ...change,
  };
}

test("an empty library is valid", () => assert.deepEqual(catalog([]), []));

test("the shelf keeps lesson order and only sends navigation data", () => {
  const shelf = catalog([
    subject([lesson(), lesson({ slug: "two", title: "Two" })]),
  ]);
  assert.deepEqual(lessonsOf(shelf), [
    {
      id: "test/module/one",
      title: "One",
      minutes: 5,
      subject: "Test",
      module: "Module",
    },
    {
      id: "test/module/two",
      title: "Two",
      minutes: 5,
      subject: "Test",
      module: "Module",
    },
  ]);
  assert.deepEqual(JSON.parse(JSON.stringify(shelf)), shelf);
});

test("slugs must be URL-safe and unique among siblings", () => {
  for (const slug of ["", "Upper", "a/b", "a--b", "-a", "a b"])
    assert.throws(
      () => catalog([subject([lesson({ slug })])]),
      /Invalid or duplicate/,
    );
  assert.throws(() => catalog([subject(), subject()]), /Invalid or duplicate/);
  assert.throws(
    () => catalog([subject([lesson(), lesson()])]),
    /Invalid or duplicate/,
  );
  assert.equal(
    lessonsOf(catalog([subject(), subject(undefined, { slug: "other" })]))
      .length,
    2,
  );
});

test("empty subjects and modules are rejected", () => {
  assert.throws(
    () => catalog([subject(undefined, { modules: [] })]),
    /No modules in test/,
  );
  assert.throws(() => catalog([subject([])]), /No lessons in test\/module/);
  assert.throws(
    () => catalog([subject(undefined, { summary: " " })]),
    /No summary/,
  );
});

test("incomplete lessons name the lesson and the problem", () => {
  const source = lesson().sources[0];
  const cases: [Partial<Lesson>, RegExp][] = [
    [{ minutes: 0 }, /minutes/],
    [{ minutes: 1.5 }, /minutes/],
    [{ practice: " " }, /practice/],
    [{ recall: { question: "Why?", explanation: "" } }, /recall/],
    [{ sources: [] }, /source/],
    [{ sources: [{ ...source, url: "http://example.com" }] }, /https/],
    [{ sources: [{ ...source, url: "not a url" }] }, /https/],
    [{ sources: [source, source] }, /unique/],
    [{ dive: { title: " ", minutes: 5, Body: () => null } }, /dive/],
    [{ dive: { title: "Deeper", minutes: 0, Body: () => null } }, /dive/],
  ];
  for (const [change, message] of cases)
    assert.throws(
      () => catalog([subject([lesson(change)])]),
      (e: Error) => {
        assert.match(e.message, /test\/module\/one/);
        assert.match(e.message, message);
        return true;
      },
    );
});

test("the registered shelf passes catalog validation", async () => {
  const { library } = await import("../library");
  assert.doesNotThrow(() => catalog(library));
});

test("glossary slugs, links, and reserved module slugs are validated", () => {
  assert.throws(
    () =>
      catalog([
        subject(undefined, {
          modules: [
            { slug: "glossary", title: "Glossary", goal: "G", lessons: [lesson()] },
          ],
        }),
      ]),
    /Reserved module slug/,
  );

  assert.throws(
    () =>
      catalog([
        subject(undefined, {
          glossary: [{ slug: "BadSlug", term: "Bad", summary: "Oops" }],
        }),
      ]),
    /Invalid or duplicate glossary term/,
  );

  assert.throws(
    () =>
      catalog([
        subject(undefined, {
          glossary: [
            { slug: "term", term: "Term", summary: "Ok", lesson: "module/missing" },
          ],
        }),
      ]),
    /Unknown glossary lesson target/,
  );

  const valid = subject(undefined, {
    glossary: [
      {
        slug: "visual",
        term: "Visual",
        summary: "Interactive concept.",
        Body: () => null,
      },
      {
        slug: "linked",
        term: "Linked",
        summary: "Taught in lesson one.",
        lesson: "module/one",
      },
    ],
  });
  assert.doesNotThrow(() => catalog([valid]));
  const resolved = resolveGlossary(valid);
  assert.equal(resolved.visual.href, "/library/test/glossary/visual");
  assert.equal(resolved.visual.isGlossaryPage, true);
  assert.equal(resolved.linked.href, "/library/test/module/one");
  assert.equal(resolved.linked.linkLabel, "One");
});
