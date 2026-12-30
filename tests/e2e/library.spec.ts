import { expect, test } from "@playwright/test";

test("guests can navigate, search and set a reading theme", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Library", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Toggle light and dark mode" })
    .click();
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "In progress" }).click();
  await expect(page.getByText("Nothing in progress")).toBeVisible();
  await page.getByRole("button", { name: "View all subjects" }).click();
  if (await page.getByRole("button", { name: "How it works" }).count()) {
    await page.getByRole("button", { name: "How it works" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  }
  await page.keyboard.press("/");
  const search = page.getByRole("textbox", { name: "Search library" });
  await expect(search).toBeFocused();
  await search.fill("unlikely-to-be-a-subject-632849");
  await expect(page.getByText("No matches")).toBeVisible();
  await page.getByRole("button", { name: "Clear search and filters" }).click();
  for (const name of ["Bookmarks", "Progress"]) {
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(
      page.getByRole("link", { name: "Browse library" }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.body.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
  }
});

test("learners can work through the AI module, labs, and optional deep dives", async ({
  page,
}) => {
  const noOverflow = async () =>
    expect(
      await page.evaluate(() => document.body.scrollWidth <= window.innerWidth),
    ).toBeTruthy();

  await page.goto("/");
  await page.getByRole("link", { name: /Artificial intelligence/i }).click();
  await expect(
    page.getByRole("heading", { name: "Artificial intelligence", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Where to go next", exact: true }),
  ).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /From examples to language models/i })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "From examples to language models",
      exact: true,
    }),
  ).toBeVisible();

  // Lesson 1: systems + deep dive + solution disclosure
  await page
    .getByRole("link", { name: /What lives inside an AI assistant/i })
    .click();
  await page.getByRole("button", { name: "Closed", exact: true }).click();
  await expect(page.getByText("20 min", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Brief", exact: true }).click();
  await expect(page.getByText("ETA ≈ 20 min.")).toBeVisible();
  await page.getByText("Compare your reasoning").click();
  await expect(page.getByText(/medical protocol tree is a rule engine/i)).toBeVisible();
  await noOverflow();

  await page.getByRole("link", { name: /Go deeper · Shortest paths/i }).click();
  await expect(
    page.getByRole("heading", {
      name: "Shortest paths and edge costs",
      exact: true,
    }),
  ).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 2: training + deep dive
  await page.getByRole("link", { name: /Next · How a model learns/i }).click();
  await page.getByRole("button", { name: "Take 10 steps" }).click();
  await page.getByRole("button", { name: "Check held-out trip" }).click();
  await expect(page.getByText(/held-out 6 km trip took 23 minutes/i)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Calculating a gradient by hand/i })
    .click();
  await expect(page.getByText(/Mean slope -20\.80/)).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 3: tokens + deep dive
  await page.getByRole("link", { name: /Next · One token at a time/i }).click();
  await page.getByRole("button", { name: "Sample next token" }).click();
  await page.getByRole("button", { name: "Write three samples" }).click();
  await expect(page.getByText(/Three draws at temperature/i)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Counting token pairs in Python/i })
    .click();
  await page.getByRole("button", { name: "Add a second c pair" }).click();
  await expect(page.getByText(/2 \/ 4 ≈ 50%/).first()).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 4: attention + deep dive
  await page
    .getByRole("link", { name: /Next · How context sharpens meaning/i })
    .click();
  await page.getByRole("button", { name: "borrow money" }).click();
  await expect(page.getByText("River 50%")).toBeVisible();
  await page.getByRole("button", { name: "Next token" }).click();
  await page.getByRole("button", { name: "Next token" }).click();
  await expect(page.getByText(/bank that lends money/i)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Dot products, scaling, and softmax/i })
    .click();
  await page.getByRole("button", { name: "Halfway" }).click();
  await expect(page.getByText(/50% of the blend/).first()).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 5: memory + deep dive + dark mode check
  await page
    .getByRole("link", { name: /Next · What changes when you correct an AI/i })
    .click();
  await page.getByRole("button", { name: "Correct to 8 pm" }).click();
  await expect(page.getByText("Source · Chat correction")).toBeVisible();
  await page.getByRole("button", { name: "Fresh chat" }).click();
  await expect(page.getByText("Source · Learned preference")).toBeVisible();
  await page.getByRole("button", { name: "Train one step on 8 pm" }).click();
  await page.getByRole("button", { name: "Train one step on 8 pm" }).click();
  await expect(page.getByText("8 pm", { exact: true })).toBeVisible();
  await page
    .getByRole("button", { name: "Toggle light and dark mode" })
    .click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Evaluating a retrieval assistant/i })
    .click();
  await page.getByRole("button", { name: "Run 4" }).click();
  await page.getByRole("button", { name: "Check diagnosis" }).click();
  await expect(page.getByText(/no supporting evidence/i)).toBeVisible();
  await noOverflow();
});
