import { expect, test, type Page } from "@playwright/test";

async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(overflow).toBe(false);
}

test("homepage is a directory without conversion inputs", async ({ page }) => {
  await page.goto("./");
  await expect(page.getByRole("heading", { name: "All measurements" })).toBeVisible();
  await expect(page.getByText(/\d+ categories · \d+ units/)).toBeVisible();
  const inputs = page.locator("main input");
  await expect(inputs).toHaveCount(1);
  await expect(page.locator("#directory-search")).toBeVisible();
  await page.locator("#directory-search").fill("100 kg");
  const kilogram = page.getByRole("link", { name: "Kilogram 100 · kg · Mass" });
  await expect(kilogram).toBeVisible();
  await expect(kilogram).toHaveAttribute("href", /unit=kg&value=100/);
  await expect(page.locator("main")).not.toContainText(/\d+\.\d+\s*lb/);
});

test("editing one unit updates the others", async ({ page }) => {
  await page.goto("convert/length/");
  await page.locator("#unit-cm").fill("100");
  await expect(page.locator("#unit-m")).toHaveValue("1");
  await expect(page.locator("#unit-in")).toHaveValue(/^39\.3700787/);
  await page.locator("#unit-m").fill("2");
  await expect(page).toHaveURL(/unit=m&value=2/);
  await expect(page.locator("#unit-m")).toBeFocused();
  await expect(page.locator("#unit-cm")).toHaveValue("200");
});

test("temperature below absolute zero is rejected", async ({ page }) => {
  await page.goto("convert/temperature/");
  await page.locator("#unit-C").fill("-300");
  await expect(page.getByRole("status")).toContainText("Below absolute zero");
});

test("share link and direct load restore compound and contextual values", async ({ page }) => {
  await page.goto("convert/length/");
  await expect(page.getByLabel("Feet and inches, Foot")).toHaveValue("3");
  await expect(page.getByLabel("Feet and inches, Inch")).toHaveValue("3.37007874");
  await page.getByLabel("Feet and inches, Foot").fill("5");
  await page.getByLabel("Feet and inches, Inch").fill("10");
  await expect(page).toHaveURL(/compound=ft-in/);
  await expect(page).toHaveURL(/ft=5/);
  await expect(page).toHaveURL(/in=10/);
  await page.getByRole("button", { name: "Copy share link" }).click();
  const shared = await page.evaluate(() => navigator.clipboard.readText());
  expect(shared).toContain("compound=ft-in");
  expect(shared).toContain("ft=5");
  expect(shared).toContain("in=10");
  expect(shared).not.toContain("unit=");

  await page.goto("convert/typography/?unit=rem&value=1.5&base=18");
  await expect(page.locator("#unit-rem")).toHaveValue("1.5");
  await expect(page.getByLabel("Base size")).toHaveValue("18");
  await page.goto(shared);
  await expect(page.getByLabel("Feet and inches, Foot")).toHaveValue("5");
  await expect(page.getByLabel("Feet and inches, Inch")).toHaveValue("10");
  await expect(page.locator("#unit-m")).toHaveValue("1.778");
});

test("command palette opens a unit", async ({ page }) => {
  await page.goto("./");
  await page.keyboard.press("Meta+k");
  const dialog = page.getByRole("dialog");
  await dialog.getByPlaceholder("Search categories, units, symbols").fill("psi");
  await dialog.getByRole("option", { name: /Pound per square inch/ }).click();
  await expect(page).toHaveURL(/\/convert\/pressure\/\?unit=psi&value=1/);
});

test("screenshots for visual review", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("./");
  await page.screenshot({ path: "test-results/home-1440-dark.png" });
  await page.goto("convert/length/");
  await page.screenshot({ path: "test-results/length-1440-dark.png" });
  await page.getByRole("button", { name: "Appearance" }).click();
  await page.getByRole("menuitem", { name: "Light" }).click();
  await page.screenshot({ path: "test-results/length-1440-light.png" });
  await page.goto("./");
  await page.screenshot({ path: "test-results/home-1440-light.png" });
  await page.getByRole("button", { name: "Appearance" }).click();
  await page.getByRole("menuitem", { name: "Dark" }).click();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("convert/length/");
  await page.screenshot({ path: "test-results/length-375-dark.png" });
  await page.goto("./");
  await page.screenshot({ path: "test-results/home-375-dark.png" });
});

test("layouts stay within the viewport", async ({ page }) => {
  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./");
    await expectNoHorizontalOverflow(page);
    await page.goto("convert/length/");
    await expectNoHorizontalOverflow(page);
    await page.goto("reference/");
    await expectNoHorizontalOverflow(page);
  }
});
