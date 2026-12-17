import { expect, test } from "@playwright/test";

for (const path of ["/", "/en"]) {
  test(`${path} renders without errors or horizontal overflow`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText("Chaima Matoussi");
    await expect(page.locator("html")).toHaveAttribute("lang", path === "/" ? "fr" : "en");
    for (const id of ["about", "experience", "projects", "skills", "education", "contact"])
      await expect(page.locator(`#${id}`)).toBeAttached();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await page.waitForTimeout(2600); // let the pipeline sequence finish
    await page.screenshot({ path: `test-results/shots/${info.project.name}${path === "/" ? "-fr" : "-en"}.png`, fullPage: true });
    expect(errors).toEqual([]);
  });
}

test("theme choice persists across reloads", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: "Passer en thème sombre" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.screenshot({ path: `test-results/shots/${test.info().project.name}-dark.png`, fullPage: true });
});

test("language switch goes to the other locale", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "English version" }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.getByRole("heading", { level: 2, name: "Experience" })).toBeVisible();
});

test("experience and case study disclosures expand", async ({ page }) => {
  await page.goto("/");
  const first = page.getByRole("button", { name: "Masquer le détail" }).first();
  await expect(first).toHaveAttribute("aria-expanded", "true");
  const more = page.getByRole("button", { name: "Voir le détail" }).first();
  await more.click();
  await expect(page.getByText("Protection contre les attaques DDoS")).toBeVisible();
  await page.getByRole("button", { name: "Lire l'étude de cas" }).first().click();
  await expect(page.getByRole("heading", { name: "Sa contribution" }).first()).toBeVisible();
});

test("contact form validates then composes an email", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Écrire l'e-mail" }).click();
  await expect(page.getByText(/Indiquez votre nom/)).toBeVisible();
  // Capture the mailto: the browser would hand to the mail app.
  await page.evaluate(() => {
    const w = window as unknown as { __mailto: string; open: (u: string) => null };
    w.open = (u: string) => ((w.__mailto = u), null);
  });
  await page.getByLabel("Votre nom").fill("Recruteuse Test");
  await page.getByLabel("Votre message").fill("Bonjour Chaima");
  await page.getByRole("button", { name: "Écrire l'e-mail" }).click();
  await expect(page.getByText(/Indiquez votre nom/)).toHaveCount(0);
  const mailto = await page.evaluate(() => (window as unknown as { __mailto: string }).__mailto);
  expect(mailto).toContain("mailto:Matoussi-chaima@hotmail.com");
  expect(decodeURIComponent(mailto)).toContain("Bonjour Chaima");
});

test("CV download link points to the PDF", async ({ request }) => {
  const res = await request.get("/cv-chaima-matoussi.pdf");
  expect(res.ok()).toBeTruthy();
  expect(res.headers()["content-type"]).toContain("pdf");
});

test("mobile menu opens and closes on navigation", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation").getByRole("link", { name: "Projets" }).click();
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
});
