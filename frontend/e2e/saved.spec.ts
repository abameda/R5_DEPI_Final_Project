import { expect, test } from "@playwright/test";

test("save jobs from the list and the detail, reload, find them in Saved jobs and remove them", async ({ page }) => {
  await page.goto("/explorer");
  const main = page.getByRole("main");
  await expect(page.getByText(/Page 1 of/).first()).toBeVisible();

  // from the list: the bookmark on the first row
  const rowSave = main.getByRole("listitem").first().getByRole("button", { name: /^Save / });
  const first = (await rowSave.getAttribute("aria-label"))!.replace(/^Save /, "");
  await rowSave.click();
  await expect(rowSave).toHaveAttribute("aria-pressed", "true");

  // from the detail panel of the second row
  await main.getByRole("listitem").nth(1).getByRole("button").first().click();
  const detail = page.getByRole("complementary", { name: "Job details" });
  const panelSave = detail.getByRole("button", { name: "Save", exact: true });
  await expect(panelSave).toBeVisible(); // shown once the posting has loaded, so the heading is its title
  const second = (await detail.getByRole("heading", { level: 2 }).textContent())!;
  await panelSave.click();
  await expect(panelSave).toHaveAttribute("aria-pressed", "true");
  await expect(main.getByRole("button", { name: `Save ${second}` }).first()).toHaveAttribute("aria-pressed", "true");

  // kept in this browser across a reload
  await page.reload();
  const savedLink = page.getByRole("link", { name: "Saved jobs (2)" });
  await expect(savedLink).toBeVisible();
  await savedLink.click();
  await expect(page).toHaveURL(/\/saved$/);
  await expect(page.getByRole("heading", { level: 1, name: "Saved jobs" })).toBeVisible();
  await expect(page.getByText("2 saved jobs")).toBeVisible();
  const removeFirst = page.getByRole("button", { name: `Remove ${first} from saved jobs` });
  const removeSecond = page.getByRole("button", { name: `Remove ${second} from saved jobs` });
  await expect(removeFirst).toBeVisible();
  await expect(removeSecond).toBeVisible();

  await removeFirst.click();
  await expect(removeFirst).toHaveCount(0);
  await expect(page.getByText("1 saved job", { exact: true })).toBeVisible();
  await removeSecond.click();
  await expect(page.getByText("No saved jobs yet")).toBeVisible();
  await expect(page.getByRole("link", { name: "Saved jobs", exact: true }).first()).toBeVisible();
});

test("a saved job that left the dataset is marked and can be removed", async ({ page }) => {
  await page.goto("/saved");
  await page.evaluate(() => localStorage.setItem("jmi-saved", JSON.stringify([
    { job_id: "gone-after-rebuild", title: "Old analyst posting", company: "Acme", country: "Egypt", saved_at: "2026-10-01T10:00:00Z" },
  ])));
  await page.reload();
  await expect(page.getByText("No longer in the dataset")).toBeVisible();
  await expect(page.getByRole("alert").filter({ hasText: "could not be loaded" })).toHaveCount(0);
  await page.getByRole("button", { name: "Remove Old analyst posting from saved jobs" }).click();
  await expect(page.getByText("No saved jobs yet")).toBeVisible();
});
