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
