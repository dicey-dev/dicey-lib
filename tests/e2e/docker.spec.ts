import { expect, test } from "@playwright/test";

test("learners can work through the Docker module, labs, and optional deep dives", async ({
  page,
}) => {
  const noOverflow = async () =>
    expect(
      await page.evaluate(() => document.body.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
  const press = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  const status = page.getByRole("status");
  const dive = async (title: RegExp, check: () => Promise<void>) => {
    await noOverflow();
    await page.getByRole("link", { name: title }).click();
    await expect(page.getByText("Optional deep dive")).toBeVisible();
    await check();
    await noOverflow();
    await page.getByRole("link", { name: /Return to the lesson/i }).click();
  };

  await page.goto("/");
  await page.getByRole("link", { name: /Docker & Compose/i }).click();
  await expect(
    page.getByRole("heading", { name: "Where to go next", exact: true }),
  ).toBeVisible();
  await noOverflow();
  await page
    .getByRole("link", { name: /What a container is made of/i })
    .click();

  // Lesson 1: namespaces
  await page.getByRole("link", { name: /One process, two views/i }).click();
  await press("Process IDs private");
  await expect(page.getByText("4312", { exact: true })).toBeVisible();
  await expect(page.getByText("/app /bin /etc")).toBeVisible();
  await press("PID");
  await expect(
    page.getByText(/One process can have a different PID/),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await dive(/Go deeper · Which views/i, async () => {
    await press("Network helper");
    await expect(
      status.filter({ hasText: "share one localhost" }),
    ).toBeVisible();
  });

  // Lesson 2: limits
  await page.getByRole("link", { name: /Next · What happens at/i }).click();
  await press("0.5");
  await expect(page.getByText("Done after 350 ms.")).toBeVisible();
  await press("Memory");
  await page.getByRole("slider").press("End");
  await expect(page.getByText("Killed · exit code 137.")).toBeVisible();
  await dive(/Go deeper · Finding a hidden/i, async () => {
    await press("Web app");
    await press("Check diagnosis");
    await expect(page.getByText(/a quarter of the periods/)).toBeVisible();
  });

  // Lesson 3: layers
  await page.getByRole("link", { name: /Next · Where deleted/i }).click();
  await press("Edit /app/archive.tar");
  await expect(page.getByText("300 MB", { exact: true })).toBeVisible();
  await press("Delete /app/archive.tar");
  await expect(page.getByText("341 MB", { exact: true })).toBeVisible();
  await dive(/Go deeper · Why a typo/i, async () => {
    await press("Source file");
    await expect(page.getByText("Rebuild time · 76 s")).toBeVisible();
    await press("Package files");
    await expect(page.getByText("Rebuild time · 16 s")).toBeVisible();
  });

  // Lesson 4: mounts
  await page.getByRole("link", { name: /Next · What a mount/i }).click();
  await press("Host folder");
  await press("Write note.txt");
  await expect(page.getByText(/Permission denied/)).toBeVisible();
  await page
    .getByRole("group", { name: "Mounted at /data" })
    .getByRole("button", { name: "Named volume" })
    .click();
  await press("Write note.txt");
  await press("Recreate container");
  await expect(page.getByText("seed.db · note.txt")).toHaveCount(2);
  await dive(/Go deeper · Why an edited/i, async () => {
    await press("Replace by rename");
    await expect(page.getByText(/still holds the old one/)).toBeVisible();
  });

  // Lesson 5: signals
  await page.getByRole("link", { name: /Next · Why stopping/i }).click();
  await press("Stop container");
  await expect(page.getByText(/exit code 137/)).toBeVisible();
  await press("Script uses exec");
  await press("Stop container");
  await expect(page.getByText(/Clean stop/)).toBeVisible();
  await press("Toggle light and dark mode");
  await dive(/Go deeper · What runs/i, async () => {
    await press("Stop dockerd");
    await expect(page.getByText(/shuts down its running/)).toBeVisible();
  });
});
