import { expect, test } from "@playwright/test";

test("trace a release from Pod recovery to EKS capacity and health checks", async ({
  page,
}) => {
  const choose = async (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  const lab = page.locator(".prose section");
  const next = async () => {
    await page.getByText("Compare your reasoning").click();
    await expect(page.locator(".solution p")).toBeVisible();
    expect(
      await page.evaluate(() => document.body.scrollWidth <= window.innerWidth),
    ).toBeTruthy();
    await page.getByRole("link", { name: /^Next ·/ }).click();
  };
  await page.goto("/");
  await page.getByRole("link", { name: /Kubernetes/ }).click();
  await page.getByRole("link", { name: /Deploy and scale a web app/ }).click();
  await page.getByRole("link", { name: /Who replaces a failed Pod/ }).click();
  await choose("Crash process");
  await choose("Let the cluster respond");
  await expect(lab).toContainText("B · restarted");
  await choose("Remove Pod");
  await choose("Let the cluster respond");
  await expect(lab).toContainText("C · ready");
  await next();
  await choose("v2 fails");
  await expect(lab).toContainText("2 available · 3 active");
  await choose("Undo failed release");
  await expect(lab).toContainText("2 available · 2 active");
  await next();
  await choose("Replace A with C");
  await choose("Wrong port");
  await expect(lab).toContainText("10.2.0.23:8081");
  await choose("Wrong selector");
  await expect(lab).toContainText("No matching Pods");
  await next();
  await choose("Rule only");
  await expect(lab).toContainText("No proxy address");
  await choose("Operator and rule");
  await choose("None ready");
  await expect(lab).toContainText("No ready targets");
  await next();
  await choose("Both on A");
  await choose("Lose A");
  await expect(lab).toContainText("0 of 2 serving");
  await choose("After replacement attempts");
  await expect(lab).toContainText("1 Pending");
  await choose("Split replicas");
  await expect(lab).toContainText("2 of 2 serving");
  await next();
  await page.getByRole("button", { name: "375m" }).press("Enter");
  await expect(lab).toContainText("5 desired · 1 Pending");
  await choose("600m");
  await choose("6 Pods");
  await expect(lab).toContainText("6 desired · 0 Pending");
  await next();
  await choose("Add app replicas");
  await expect(lab).toContainText("Insufficient cpu");
  await choose("Raise node group maximum");
  await expect(lab).toContainText("All five targets healthy");
  await choose("Unhealthy targets");
  await expect(lab).toContainText("Target.ResponseCodeMismatch");
  await choose("Fix ALB check");
  await expect(lab).toContainText("All five targets healthy");
  await choose("Check your reasoning");
  await expect(
    page.getByText(/Kubernetes and the load balancer run separate checks/),
  ).toBeVisible();
});
