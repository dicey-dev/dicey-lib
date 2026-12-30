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

  // Lesson 3: tokens + inline jargon popover (keyboard + click) + visual softmax page + glossary + deep dive
  await page.getByRole("link", { name: /Next · One token at a time/i }).click();
  const softmaxTrigger = page.getByRole("button", { name: "softmax", exact: true });
  await softmaxTrigger.focus();
  await page.keyboard.press("Enter");
  const softmaxDialog = page.getByRole("dialog", { name: "Softmax" });
  await expect(softmaxDialog).toBeVisible();
  await expect(softmaxDialog).toContainText("probabilities that add up to 100%");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(
    softmaxDialog.getByRole("link", { name: /Explore softmax visually/i }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(softmaxDialog).toBeHidden();
  await expect(softmaxTrigger).toBeFocused();

  await softmaxTrigger.click();
  await expect(softmaxDialog).toBeVisible();
  await noOverflow();
  await softmaxDialog
    .getByRole("link", { name: /Explore softmax visually/i })
    .click();
  await expect(
    page.getByRole("heading", { name: "Softmax", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "All negative", exact: true }).click();
  await expect(page.locator(".ai-lab").getByRole("status")).toContainText(
    "“robot”",
  );
  await noOverflow();
  await page.getByRole("link", { name: /All key terms/i }).click();
  await expect(
    page.getByRole("heading", { name: "Key terms", exact: true }),
  ).toBeVisible();
  await noOverflow();
  await page.goBack();
  await page.getByRole("link", { name: /Back to lesson/i }).first().click();
  await expect(page).toHaveURL(/\/library\/ai\/first-principles\/tokens$/);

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

test("learners can work through the Tailscale module, labs, and deep dives", async ({
  page,
}) => {
  const noOverflow = async () =>
    expect(
      await page.evaluate(() => document.body.scrollWidth <= window.innerWidth),
    ).toBeTruthy();

  await page.goto("/");
  await page.getByRole("link", { name: /Tailscale & networking/i }).click();
  await expect(
    page.getByRole("heading", { name: "Tailscale & networking", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Where to go next", exact: true }),
  ).toBeVisible();
  await noOverflow();

  await page.getByRole("link", { name: /From phone to home service/i }).click();
  await expect(
    page.getByRole("heading", {
      name: "From phone to home service",
      exact: true,
    }),
  ).toBeVisible();

  // Lesson 1: control and data planes + deep dive + solution
  await page
    .getByRole("link", { name: /Two planes and two addresses/i })
    .click();
  await page.getByRole("button", { name: "Cellular 5G" }).click();
  await expect(page.getByText(/198\.51\.100\.77 · UDP 61004/)).toBeVisible();
  await page.getByRole("button", { name: "Control plane (netmap)" }).click();
  await expect(page.getByText(/Control plane active on Cellular 5G/)).toBeVisible();
  await page.getByText("Compare your reasoning").click();
  await expect(page.getByText(/WireGuard public key stay the same/i)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Why 100\.64\.0\.0\/10/i })
    .click();
  await expect(
    page.getByRole("heading", {
      name: "Why 100.64.0.0/10 avoids Wi-Fi collisions",
      exact: true,
    }),
  ).toBeVisible();
  await page.getByRole("button", { name: /Office Wi-Fi/i }).click();
  await expect(page.getByText(/Clear on 10\.0\.0\.0\/8/)).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 2: NAT traversal and DERP + deep dive
  await page
    .getByRole("link", { name: /Next · Punching through NAT/i })
    .click();
  await page.getByRole("button", { name: "Step 4" }).click();
  await expect(page.getByText(/Direct peer-to-peer WireGuard/)).toBeVisible();
  await page.getByRole("button", { name: "Hard NAT (symmetric)" }).click();
  await expect(page.getByText(/Encrypted DERP relay fallback/)).toBeVisible();
  await noOverflow();

  await page.getByRole("link", { name: /Go deeper · Easy NAT versus hard NAT/i }).click();
  await expect(
    page.getByRole("heading", {
      name: "Easy NAT versus hard NAT port maps",
      exact: true,
    }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Hard NAT (endpoint-dependent)" })
    .click();
  await expect(page.getByText(/Public port 58412/)).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 3: MagicDNS and routing + deep dive
  await page
    .getByRole("link", { name: /Next · MagicDNS, routes, and the life of a packet/i })
    .click();
  await page.getByRole("button", { name: "Hop 2" }).click();
  await expect(page.getByText(/100\.64\.0\.4 matches the specific/)).toBeVisible();
  await page.getByRole("button", { name: /example\.org/i }).click();
  await expect(page.getByText(/Public IP skips Tailscale/)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · How cryptokey routing blocks IP spoofing/i })
    .click();
  await page.getByRole("button", { name: /Spoof 100\.64\.0\.99/i }).click();
  await expect(page.getByText(/DROPPED · key mismatch/)).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 4: Private HTTPS + deep dive
  await page
    .getByRole("link", { name: /Next · Private HTTPS without opening port 80/i })
    .click();
  await page.getByRole("button", { name: "Step 4" }).click();
  await expect(page.getByText(/No certificate issued/)).toBeVisible();
  await page.getByRole("button", { name: /DNS-01/i }).click();
  await expect(page.getByText(/Trusted certificate delivered/)).toBeVisible();
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · What Certificate Transparency logs reveal/i })
    .click();
  await page.getByRole("button", { name: /home public IP/i }).click();
  await expect(page.getByText(/Stays private on your tailnet/)).toBeVisible();
  await noOverflow();
  await page.getByRole("link", { name: /Return to the lesson/i }).click();

  // Lesson 5: Exposure modes + deep dive + mobile width + dark mode
  await page
    .getByRole("link", { name: /Next · Host Tailscale, Serve, and per-service identities/i })
    .click();
  await page.getByRole("button", { name: "Guest phone (Photos only)" }).click();
  await page.getByRole("button", { name: "Per-service identity" }).click();
  await expect(page.getByText(/https:\/\/photos\.otter-pike\.ts\.net/).first()).toBeVisible();
  await page.setViewportSize({ width: 375, height: 812 });
  await page
    .getByRole("button", { name: "Toggle light and dark mode" })
    .click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await noOverflow();

  await page
    .getByRole("link", { name: /Go deeper · Tailscale Serve versus Tailscale Funnel/i })
    .click();
  await expect(page.getByText(/BLOCKED · Serve answers tailnet peers only/)).toBeVisible();
  await page.getByRole("button", { name: "tailscale funnel" }).click();
  await expect(page.getByText(/REACHABLE PUBLICLY/)).toBeVisible();
  await noOverflow();
});

test("AI prerequisites connect nine working labs to the original module", async ({
  page,
  isMobile,
}) => {
  const lab = page.locator(".ai-lab");
  const status = lab.getByRole("status");
  const button = (name: string) =>
    lab.getByRole("button", { name, exact: true });
  const slider = (name: string) =>
    lab.getByRole("slider", { name: new RegExp("^" + name) });
  const next = async () => page.getByRole("link", { name: /^Next · / }).click();

  async function checkLesson() {
    await expect(lab.locator(".lab-legend")).toBeVisible();
    await page.getByText("Compare your reasoning").click();
    await expect(page.locator(".solution p")).toBeVisible();
    const sizes = isMobile ? [390, 320] : [page.viewportSize()!.width];
    const original = page.viewportSize()!;
    for (const width of sizes) {
      await page.setViewportSize({ ...original, width });
      await page.evaluate(() => document.fonts.ready);
      expect(
        await page.evaluate(() =>
          [
            document.documentElement,
            ...document.querySelectorAll(".prose pre, .ai-lab, .lab-chart"),
          ]
            .filter((el) => el.scrollWidth > el.clientWidth)
            .map((el) => el.tagName),
        ),
      ).toEqual([]);
    }
    await page.setViewportSize(original);
  }

  await page.goto("/library/ai");
  await expect(page.locator("article a.panel h2")).toHaveText([
    "Linear algebra for AI",
    "Calculus for AI",
    "Machine learning and deep learning",
    "From examples to language models",
  ]);
  await page.getByRole("link", { name: /Linear algebra for AI/ }).click();
  await page.getByRole("link", { name: /How a token becomes/ }).click();
  await button("Equal blend").click();
  await expect(status).toContainText("Sum · (1.5, 1.5)");
  await slider("Fish scale").press("Home");
  await expect(status).toContainText("Sum · (-1.5, 0)");
  await checkLesson();

  await next();
  for (let i = 0; i < 3; i++) await slider("Angle").press("ArrowRight");
  await slider("Key length").press("End");
  await expect(status).toContainText("Dot product · 0.00");
  await checkLesson();

  await next();
  await button("Flatten").click();
  await button("Loan").click();
  await expect(status).toContainText("Both tokens land on the same point");
  await checkLesson();

  await page.getByRole("link", { name: /Next module · Calculus/ }).click();
  await page.getByRole("link", { name: /Which way is downhill/ }).click();
  await button("0.01").click();
  await expect(status).toContainText("Step slope · -3.99");
  await checkLesson();

  await next();
  await expect(status).toContainText("Loss · 6 → 1");
  await button("Find minimum").click();
  await expect(status).toContainText("Gradient · (0, 0)");
  await checkLesson();

  await next();
  await slider("Weight in min").press("ArrowRight");
  await slider("Weight in min").press("ArrowRight");
  await expect(status).toContainText("Actual change · 0.04");
  await checkLesson();

  await page
    .getByRole("link", { name: /Next module · Machine learning/ })
    .click();
  await page.getByRole("link", { name: /Which model earns/ }).click();
  await page
    .getByRole("button", { name: "Toggle light and dark mode" })
    .click();
  await button("Join the dots").click();
  await expect(status).toContainText("Training · 0");
  await button("Line").click();
  await expect(status).toContainText("Validation · 0.4");
  await button("Lock choice and test").click();
  await expect(status).toContainText("Test · 1");
  await expect(button("Line")).toHaveCount(0);
  await checkLesson();

  await next();
  await expect(status).toContainText("Delay · 2 min");
  await button("ReLU").click();
  await expect(status).toContainText("Delay · 4 min");
  await checkLesson();

  await next();
  await button("Trace backward").click();
  await expect(status).toContainText("Weight slopes · (-16, -8)");
  await button("Update both weights").click();
  await expect(status).toContainText("Loss · 0.0256");
  await button("Try a negative weight").click();
  await button("Trace backward").click();
  await expect(status).toContainText("Weight slopes · (0, 0)");
  await checkLesson();
  await page.getByRole("link", { name: /Next module · From examples/ }).click();
  await expect(page).toHaveURL(/\/library\/ai\/first-principles$/);
});
