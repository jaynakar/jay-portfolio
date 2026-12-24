import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  ["/projects/hybrid-fraud-detection", "Hybrid Fraud Detection Framework"],
  ["/projects/casa-di-arte", "Casa di Arté"],
  ["/projects/mern-skill-sharing", "MERN Skill Sharing Platform"],
  ["/projects/ibm-watson-sentiment-analysis", "IBM Watson Sentiment Analysis"],
];

test("home renders, navigation works, and signal motion can pause and resume", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page).toHaveTitle(/Jay Nakar/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "THINK INSYSTEMS.",
  );
  await expect(page.locator(".signal-sculpture")).toBeVisible();
  const pause = page.getByRole("button", { name: "Pause signal motion" });
  if (await pause.isEnabled()) {
    await pause.click();
    await expect(
      page.getByRole("button", { name: "Resume signal motion" }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Resume signal motion" }).click();
  }
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: /Work/ })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport({ timeout: 15_000 });
  expect(errors).toEqual([]);
});

test("skills tabs support click and keyboard navigation", async ({ page }) => {
  await page.goto("/#skills");
  const ai = page.getByRole("tab", { name: /AI & machine learning/i });
  await ai.click();
  await expect(ai).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText(
    "Intelligence that can explain itself.",
  );
  await ai.press("ArrowDown");
  await expect(
    page.getByRole("tab", { name: /Data & cloud/i }),
  ).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Docker");
});

test("all project case studies are reachable and retain their titles", async ({
  page,
}) => {
  for (const [route, title] of routes) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      `${title}.`,
    );
    await expect(
      page.getByRole("link", { name: "Back to selected work" }),
    ).toHaveAttribute("href", "/#projects");
    await expect(
      page.getByRole("link", { name: "GITHUB PROFILE" }).first(),
    ).toHaveAttribute("href", "https://github.com/jaynakar");
  }
});

test("fraud threshold explorer uses paper values and preserves the PDF", async ({
  page,
}) => {
  await page.goto("/projects/hybrid-fraud-detection");
  await page.getByRole("button", { name: /0\.10/ }).click();
  await expect(page.locator(".threshold-results")).toContainText("0.74");
  await expect(page.locator(".threshold-results")).toContainText("0.90");
  await expect(
    page.getByRole("link", { name: "RESEARCH PAPER", exact: true }),
  ).toHaveAttribute(
    "href",
    "/papers/Hybrid_Fraud_Detection_Research_Paper.pdf",
  );
  const response = await page.request.get(
    "/papers/Hybrid_Fraud_Detection_Research_Paper.pdf",
  );
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("pdf");
});

test("Casa screenshot gallery switches images and loads the real assets", async ({
  page,
}) => {
  await page.goto("/projects/casa-di-arte");
  await page.getByRole("tab", { name: /Checkout/i }).click();
  const image = page.getByRole("img", { name: "Casa di Arté checkout screen" });
  await expect(image).toBeVisible();
  await image.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      image.evaluate((element) => (element as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(page.getByRole("tab", { name: /Checkout/i })).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("contact preserves links and copies the real email", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#contact");
  await expect(page.locator(".contact-email")).toHaveAttribute(
    "href",
    "mailto:jaynakar2784@gmail.com",
  );
  await expect(page.getByRole("link", { name: "LINKEDIN" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/jay-nakar-42338826a/",
  );
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(
    page.getByRole("button", { name: "Copy email address" }),
  ).toContainText("COPIED!");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "jaynakar2784@gmail.com",
  );
});

test("mobile menu, layout, and reduced motion are accessible", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  await expect(
    page.getByRole("button", {
      name: "Signal motion paused for reduced motion",
    }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: /Work/ })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(
    page.getByRole("navigation", { name: "Mobile navigation" }),
  ).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("timeline and research figures are interactive", async ({ page }) => {
  await page.goto("/#achievements");
  const milestone = page.getByRole("button", {
    name: /IBM Watson AI Practitioner/i,
  });
  await milestone.click();
  await expect(milestone).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#milestone-2")).toContainText(
    "Natural Language Understanding",
  );
  await page.goto("/projects/hybrid-fraud-detection");
  await page.getByRole("tab", { name: /SHAP explainability/i }).click();
  await expect(
    page.getByRole("img", {
      name: "SHAP summary plot from the fraud detection research paper",
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "OPEN FULL FIGURE" }),
  ).toHaveAttribute("href", "/projects/fraud/shap.webp");
});

test("home and case studies have no serious accessibility violations", async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const route of [
    "/",
    "/projects/hybrid-fraud-detection",
    "/projects/casa-di-arte",
    "/projects/mern-skill-sharing",
    "/projects/ibm-watson-sentiment-analysis",
  ]) {
    await page.goto(route);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      results.violations.filter(
        (item) => item.impact === "critical" || item.impact === "serious",
      ),
    ).toEqual([]);
  }
});
